// JavaScript da Plataforma ONG
document.addEventListener('DOMContentLoaded', function() {
    try {
        initNavigation();
        initFormValidation();
        initInputMasks();
        initVolunteeringFilters();
        initDonationButtons();
        initRegisterOptions();
        initSmoothScrolling();
        initAnimations();
    } catch (error) {
        console.error('Erro ao inicializar funcionalidades:', error);
    }
});

function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!navToggle || !navMenu) {
        console.warn('Elementos de navegacao nao encontrados');
        return;
    }
    
    navToggle.addEventListener('click', function() {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        const spans = navToggle.querySelectorAll('span');
        spans.forEach((span, index) => {
            if (!isExpanded) {
                if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) span.style.opacity = '0';
                if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                span.style.transform = 'none';
                span.style.opacity = '1';
            }
        });
    });
    
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => {
                span.style.transform = 'none';
                span.style.opacity = '1';
            });
        });
    });
}

function initInputMasks() {
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });
    }
    
    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d)/, '($1) $2');
                value = value.replace(/(\d{4})(\d)/, '$1-$2');
            } else {
                value = value.replace(/(\d{2})(\d)/, '($1) $2');
                value = value.replace(/(\d{5})(\d)/, '$1-$2');
            }
            e.target.value = value;
        });
    }
    
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = value;
            
            if (value.length === 9) {
                buscarEnderecoPorCEP(value);
            }
        });
    }
    
    const cnpjInput = document.getElementById('cnpj');
    if (cnpjInput) {
        cnpjInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{2})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1/$2');
            value = value.replace(/(\d{4})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });
    }
}

async function buscarEnderecoPorCEP(cep) {
    try {
        const response = await fetch('https://viacep.com.br/ws/' + cep.replace(/\D/g, '') + '/json/');
        const data = await response.json();
        
        if (!data.erro) {
            const logradouro = document.getElementById('logradouro');
            const bairro = document.getElementById('bairro');
            const cidade = document.getElementById('cidade');
            const estado = document.getElementById('estado');
            
            if (logradouro) logradouro.value = data.logradouro || '';
            if (bairro) bairro.value = data.bairro || '';
            if (cidade) cidade.value = data.localidade || '';
            if (estado) estado.value = data.uf || '';
        } else {
            showNotification('CEP nao encontrado', 'error');
        }
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        showNotification('Erro ao buscar CEP', 'error');
    }
}

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(form)) {
                handleFormSubmission(form);
            }
        });
        
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(input);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(input);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (form.id === 'registerForm') {
        isValid = validateRegisterForm(form) && isValid;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo e obrigatorio';
    }
    
    if (value && isValid) {
        switch (fieldName) {
            case 'email':
                if (!isValidEmail(value)) {
                    isValid = false;
                    errorMessage = 'Digite um e-mail valido';
                }
                break;
                
            case 'cpf':
                if (!isValidCPF(value)) {
                    isValid = false;
                    errorMessage = 'Digite um CPF valido';
                }
                break;
                
            case 'telefone':
                if (!isValidPhone(value)) {
                    isValid = false;
                    errorMessage = 'Digite um telefone valido';
                }
                break;
                
            case 'cep':
                if (!isValidCEP(value)) {
                    isValid = false;
                    errorMessage = 'Digite um CEP valido';
                }
                break;
                
            case 'cnpj':
                if (!isValidCNPJ(value)) {
                    isValid = false;
                    errorMessage = 'Digite um CNPJ valido';
                }
                break;
                
            case 'dataNascimento':
                if (!isValidDate(value)) {
                    isValid = false;
                    errorMessage = 'Data de nascimento invalida';
                }
                break;
        }
    }
    
    if (isValid) {
        clearFieldError(field);
    } else {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function validateRegisterForm(form) {
    let isValid = true;
    
    const aceitaTermos = document.getElementById('aceitaTermos');
    if (aceitaTermos && !aceitaTermos.checked) {
        showFieldError(aceitaTermos, 'Voce deve aceitar os termos de uso');
        isValid = false;
    }
    
    const dataNascimento = document.getElementById('dataNascimento');
    if (dataNascimento && dataNascimento.value) {
        const idade = calcularIdade(dataNascimento.value);
        if (idade < 14) {
            showFieldError(dataNascimento, 'Voce deve ter pelo menos 14 anos');
            isValid = false;
        }
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    
    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(cpf.charAt(i)) * (10 - i);
    }
    let remainder = 11 - (sum % 11);
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.charAt(9))) return false;
    
    sum = 0;
    for (let i = 0; i < 10; i++) {
        sum += parseInt(cpf.charAt(i)) * (11 - i);
    }
    remainder = 11 - (sum % 11);
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.charAt(10))) return false;
    
    return true;
}

function isValidPhone(phone) {
    const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return phoneRegex.test(phone);
}

function isValidCEP(cep) {
    const cepRegex = /^\d{5}-\d{3}$/;
    return cepRegex.test(cep);
}

function isValidCNPJ(cnpj) {
    cnpj = cnpj.replace(/\D/g, '');
    
    if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) {
        return false;
    }
    
    let sum = 0;
    let weight = 2;
    for (let i = 11; i >= 0; i--) {
        sum += parseInt(cnpj.charAt(i)) * weight;
        weight = weight === 9 ? 2 : weight + 1;
    }
    let remainder = sum % 11;
    let digit1 = remainder < 2 ? 0 : 11 - remainder;
    if (digit1 !== parseInt(cnpj.charAt(12))) return false;
    
    sum = 0;
    weight = 2;
    for (let i = 12; i >= 0; i--) {
        sum += parseInt(cnpj.charAt(i)) * weight;
        weight = weight === 9 ? 2 : weight + 1;
    }
    remainder = sum % 11;
    let digit2 = remainder < 2 ? 0 : 11 - remainder;
    if (digit2 !== parseInt(cnpj.charAt(13))) return false;
    
    return true;
}

function isValidDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    return date instanceof Date && !isNaN(date) && date <= today;
}

function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade--;
    }
    
    return idade;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('error');
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.id = field.name + '-error';
    errorElement.setAttribute('role', 'alert');
    
    field.parentNode.appendChild(errorElement);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', errorElement.id);
}

function clearFieldError(field) {
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    showNotification('Formulario enviado com sucesso!', 'success');
    
    console.log('Dados do formulario:', data);
    
    form.reset();
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initVolunteeringFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const volunteerCards = document.querySelectorAll('.volunteer-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            volunteerCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('fade-in');
                }
            });
        });
    });
}

function initDonationButtons() {
    const donationButtons = document.querySelectorAll('.donation-btn');
    
    donationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const amount = this.getAttribute('data-amount');
            
            donationButtons.forEach(btn => btn.classList.remove('selected'));
            this.classList.add('selected');
            
            if (amount) {
                showNotification('Valor selecionado: R$ ' + amount, 'info');
            } else {
                showCustomAmountModal();
            }
        });
    });
}

function showCustomAmountModal() {
    const amount = prompt('Digite o valor da doacao:');
    if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
        showNotification('Valor personalizado: R$ ' + parseFloat(amount).toFixed(2), 'info');
    }
}

function initRegisterOptions() {
    const registerOptions = document.querySelectorAll('.register-option');
    const voluntarioFields = document.getElementById('voluntarioFields');
    const doadorFields = document.getElementById('doadorFields');
    const organizacaoFields = document.getElementById('organizacaoFields');
    
    registerOptions.forEach(option => {
        option.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            
            registerOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            if (voluntarioFields) voluntarioFields.style.display = type === 'voluntario' ? 'block' : 'none';
            if (doadorFields) doadorFields.style.display = type === 'doador' ? 'block' : 'none';
            if (organizacaoFields) organizacaoFields.style.display = type === 'organizacao' ? 'block' : 'none';
            
            updateRequiredFields(type);
        });
    });
}

function updateRequiredFields(type) {
    const specificFields = document.querySelectorAll('#voluntarioFields input, #doadorFields input, #organizacaoFields input');
    specificFields.forEach(field => field.removeAttribute('required'));
    
    const targetFields = document.querySelectorAll('#' + type + 'Fields input[required], #' + type + 'Fields select[required]');
    targetFields.forEach(field => field.setAttribute('required', 'required'));
}

function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    const elementsToAnimate = document.querySelectorAll('.team-member, .volunteer-card, .donation-card, .testimonial, .benefit-card');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    animateCounters();
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            const displayValue = Math.floor(current);
            if (counter.textContent.includes('+')) {
                counter.textContent = displayValue.toLocaleString() + '+';
            } else if (counter.textContent.includes('R$')) {
                counter.textContent = 'R$ ' + displayValue.toLocaleString() + 'K+';
            } else {
                counter.textContent = displayValue.toLocaleString();
            }
        }, 16);
    });
}

function showNotification(message, type) {
    type = type || 'info';
    
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.innerHTML = '<div class="notification-content"><span class="notification-message">' + message + '</span><button class="notification-close" aria-label="Fechar notificacao">&times;</button></div>';
    
    const bgColor = type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : type === 'warning' ? '#F59E0B' : '#4F46E5';
    notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: ' + bgColor + '; color: white; padding: 16px 20px; border-radius: 8px; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); z-index: 10000; max-width: 400px; animation: slideIn 0.3s ease-out;';
    
    document.body.appendChild(notification);
    
    const closeButton = notification.querySelector('.notification-close');
    closeButton.addEventListener('click', () => {
        notification.remove();
    });
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

const limparFormularioBtn = document.getElementById('limparFormulario');
if (limparFormularioBtn) {
    limparFormularioBtn.addEventListener('click', function() {
        const form = document.getElementById('registerForm');
        if (form) {
            form.reset();
            
            const errorMessages = form.querySelectorAll('.error-message');
            errorMessages.forEach(error => error.remove());
            
            const errorFields = form.querySelectorAll('.error');
            errorFields.forEach(field => field.classList.remove('error'));
            
            showNotification('Formulario limpo com sucesso!', 'info');
        }
    });
}

const style = document.createElement('style');
style.textContent = '@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } } .notification-content { display: flex; align-items: center; justify-content: space-between; gap: 12px; } .notification-close { background: none; border: none; color: white; font-size: 20px; cursor: pointer; padding: 0; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; } .notification-close:hover { opacity: 0.8; } .fade-in { animation: fadeIn 0.6s ease-out; } @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } } .error { border-color: #EF4444 !important; box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important; } .error-message { color: #EF4444; font-size: 0.875rem; margin-top: 0.25rem; display: block; } .nav-menu.active { display: flex; position: absolute; top: 100%; left: 0; right: 0; background: white; flex-direction: column; padding: 1rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); z-index: 1000; } @media (min-width: 768px) { .nav-menu.active { position: static; flex-direction: row; padding: 0; box-shadow: none; } }';
document.head.appendChild(style);