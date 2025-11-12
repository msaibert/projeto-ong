// ============================================================================
// Plataforma ONG - Scripts principais
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    try {
        initNavigation();
        initModals();
        initToastSystem();
        initInputMasks();
        initFormValidation();
        initVolunteeringFilters();
        initDonationButtons();
        initRegisterOptions();
        initSmoothScrolling();
        initAnimations();
    } catch (error) {
        console.error('Erro ao inicializar funcionalidades:', error);
    }
});

// ---------------------------------------------------------------------------
// Navegação
// ---------------------------------------------------------------------------
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    const mediaQuery = window.matchMedia('(min-width: 768px)');

    if (!navToggle || !navMenu) {
        return;
    }

    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('data-visible', mediaQuery.matches ? 'true' : 'false');

    navToggle.addEventListener('click', () => {
        const isVisible = navMenu.getAttribute('data-visible') === 'true';
        navMenu.setAttribute('data-visible', String(!isVisible));
        navToggle.setAttribute('aria-expanded', String(!isVisible));
        toggleHamburgerAnimation(navToggle, !isVisible);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mediaQuery.matches) {
                closeMobileMenu(navToggle, navMenu);
            }
        });
    });

    dropdownToggles.forEach(toggle => {
        const submenu = toggle.nextElementSibling;
        if (!submenu) return;

        toggle.addEventListener('click', e => {
            const isDesktop = mediaQuery.matches;
            if (isDesktop) {
                return;
            }
            e.preventDefault();
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', String(!expanded));
            submenu.setAttribute('data-visible', String(!expanded));
        });
    });

    const handleBreakpointChange = event => {
        if (event.matches) {
            navMenu.setAttribute('data-visible', 'true');
            navToggle.setAttribute('aria-expanded', 'false');
            resetHamburger(navToggle);
            dropdownToggles.forEach(toggle => {
                toggle.setAttribute('aria-expanded', 'false');
                const submenu = toggle.nextElementSibling;
                submenu?.setAttribute('data-visible', 'false');
            });
        } else {
            navMenu.setAttribute('data-visible', 'false');
        }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleBreakpointChange);
    } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(handleBreakpointChange);
    }
}

function toggleHamburgerAnimation(toggle, isActive) {
    const spans = toggle.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (isActive) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 6px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            span.style.transform = '';
            span.style.opacity = '1';
        }
    });
}

function resetHamburger(toggle) {
    const spans = toggle.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transform = '';
        span.style.opacity = '1';
    });
}

function closeMobileMenu(toggle, navMenu) {
    navMenu.setAttribute('data-visible', 'false');
    toggle.setAttribute('aria-expanded', 'false');
    resetHamburger(toggle);
}

// ---------------------------------------------------------------------------
// Modais
// ---------------------------------------------------------------------------
function initModals() {
    const triggers = document.querySelectorAll('[data-modal-trigger]');
    const modals = document.querySelectorAll('.modal-backdrop');

    if (!triggers.length || !modals.length) return;

    const openModal = modalId => {
        const modal = document.querySelector(`.modal-backdrop[data-modal="${modalId}"]`);
        if (!modal) return;
        modal.setAttribute('data-visible', 'true');
        const focusable = modal.querySelector('button, a');
        if (focusable) {
            focusable.focus();
        }
        document.body.style.overflow = 'hidden';
    };

    const closeModal = modal => {
        modal.setAttribute('data-visible', 'false');
        document.body.style.overflow = '';
    };

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.getAttribute('data-modal-trigger');
            openModal(modalId);
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', event => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });

        const closeButtons = modal.querySelectorAll('[data-modal-close]');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => closeModal(modal));
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const visibleModal = document.querySelector('.modal-backdrop[data-visible="true"]');
        if (visibleModal) {
            closeModal(visibleModal);
        }
    });
}

// ---------------------------------------------------------------------------
// Toasts
// ---------------------------------------------------------------------------
function initToastSystem() {
    const toastButtons = document.querySelectorAll('[data-toast]');
    toastButtons.forEach(button => {
        button.addEventListener('click', () => {
            const type = button.getAttribute('data-toast') || 'info';
            showToast(`Esse é um toast de ${type}`, type);
        });
    });
}

function showToast(message, type = 'info') {
    const toastStack = document.querySelector('.toast-stack');
    if (!toastStack) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <span>${message}</span>
        <button type="button" aria-label="Fechar toast">Fechar</button>
    `;

    toast.querySelector('button').addEventListener('click', () => {
        toast.remove();
    });

    toastStack.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// ---------------------------------------------------------------------------
// Máscaras de entrada
// ---------------------------------------------------------------------------
function initInputMasks() {
    const cpfInput = document.getElementById('cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', event => {
            let value = event.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            event.target.value = value;
        });
    }

    const telefoneInput = document.getElementById('telefone');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', event => {
            let value = event.target.value.replace(/\D/g, '');
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d)/, '($1) $2');
                value = value.replace(/(\d{4})(\d)/, '$1-$2');
            } else {
                value = value.replace(/(\d{2})(\d)/, '($1) $2');
                value = value.replace(/(\d{5})(\d)/, '$1-$2');
            }
            event.target.value = value;
        });
    }

    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', event => {
            let value = event.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            event.target.value = value;

            if (value.length === 9) {
                buscarEnderecoPorCEP(value);
            }
        });
    }

    const cnpjInput = document.getElementById('cnpj');
    if (cnpjInput) {
        cnpjInput.addEventListener('input', event => {
            let value = event.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{2})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1/$2');
            value = value.replace(/(\d{4})(\d{1,2})$/, '$1-$2');
            event.target.value = value;
        });
    }
}

async function buscarEnderecoPorCEP(cep) {
    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep.replace(/\D/g, '')}/json/`);
        const data = await response.json();

        if (!data.erro) {
            const logradouro = document.getElementById('logradouro');
            const bairro = document.getElementById('bairro');
            if (logradouro) logradouro.value = data.logradouro || '';
            if (bairro) bairro.value = data.bairro || '';
            const cidade = document.getElementById('cidade');
            if (cidade) cidade.value = data.localidade || '';
            const estado = document.getElementById('estado');
            if (estado) estado.value = data.uf || '';
        } else {
            showToast('CEP não encontrado', 'warning');
        }
    } catch (error) {
        console.error('Erro ao buscar CEP', error);
        showToast('Erro ao buscar CEP', 'danger');
    }
}

// ---------------------------------------------------------------------------
// Validação de formulários
// ---------------------------------------------------------------------------
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (validateForm(form)) {
                handleFormSubmission(form);
            } else {
                showToast('Revise os campos destacados antes de enviar.', 'warning');
            }
        });

        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    if (form.id === 'registerForm') {
        isValid = validateRegisterForm(form) && isValid;
    }

    return isValid;
}

function validateField(field) {
    const value = (field.value || '').trim();
    let isValid = true;
    let message = '';

    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'Este campo é obrigatório';
    }

    if (value && isValid) {
        const validators = {
            email: isValidEmail,
            cpf: isValidCPF,
            telefone: isValidPhone,
            cep: isValidCEP,
            cnpj: isValidCNPJ,
        };

        const validator = validators[field.name];
        if (validator && !validator(value)) {
            isValid = false;
            message = `Digite um ${field.name.toUpperCase()} válido`;
        }
    }

    if (isValid) {
        clearFieldError(field);
    } else {
        showFieldError(field, message);
    }

    return isValid;
}

function validateRegisterForm(form) {
    let isValid = true;
    const aceitaTermos = form.querySelector('#aceitaTermos');
    if (aceitaTermos && !aceitaTermos.checked) {
        showFieldError(aceitaTermos, 'Você deve aceitar os termos de uso');
        isValid = false;
    }

    const dataNascimento = form.querySelector('#dataNascimento');
    if (dataNascimento && dataNascimento.value) {
        const idade = calcularIdade(dataNascimento.value);
        if (idade < 14) {
            showFieldError(dataNascimento, 'Você deve ter pelo menos 14 anos');
            isValid = false;
        }
    }

    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');

    const existingMessage = field.parentElement.querySelector('.error-message');
    if (existingMessage) {
        existingMessage.textContent = message;
        return;
    }

    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.setAttribute('role', 'alert');

    field.parentElement.appendChild(errorElement);
}

function clearFieldError(field) {
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');

    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.table(data);
    showToast('Formulário enviado com sucesso!', 'success');
    form.reset();
    form.querySelectorAll('.error-message').forEach(message => message.remove());
    form.querySelectorAll('.error').forEach(field => field.classList.remove('error'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Validações auxiliares
const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = phone => /^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(phone);
const isValidCEP = cep => /^\d{5}-\d{3}$/.test(cep);

function isValidCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    let sum = 0;
    for (let i = 0; i < 9; i++) {
        sum += parseInt(cpf.charAt(i), 10) * (10 - i);
    }
    let remainder = 11 - (sum % 11);
    if (remainder >= 10) remainder = 0;
    if (remainder !== parseInt(cpf.charAt(9), 10)) return false;

    sum = 0;
    for (let i = 0; i < 10; i++) {
        sum += parseInt(cpf.charAt(i), 10) * (11 - i);
    }
    remainder = 11 - (sum % 11);
    if (remainder >= 10) remainder = 0;
    return remainder === parseInt(cpf.charAt(10), 10);
}

function isValidCNPJ(cnpj) {
    cnpj = cnpj.replace(/\D/g, '');
    if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) return false;

    let length = cnpj.length - 2;
    let numbers = cnpj.substring(0, length);
    const digits = cnpj.substring(length);
    let sum = 0;
    let pos = length - 7;

    for (let i = length; i >= 1; i--) {
        sum += numbers.charAt(length - i) * pos--;
        if (pos < 2) pos = 9;
    }
    let result = sum % 11 < 2 ? 0 : 11 - sum % 11;
    if (result !== parseInt(digits.charAt(0), 10)) return false;

    length += 1;
    numbers = cnpj.substring(0, length);
    sum = 0;
    pos = length - 7;

    for (let i = length; i >= 1; i--) {
        sum += numbers.charAt(length - i) * pos--;
        if (pos < 2) pos = 9;
    }
    result = sum % 11 < 2 ? 0 : 11 - sum % 11;
    return result === parseInt(digits.charAt(1), 10);
}

const calcularIdade = data => {
    const hoje = new Date();
    const nascimento = new Date(data);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
        idade -= 1;
    }
    return idade;
};

// ---------------------------------------------------------------------------
// Filtros e Doações
// ---------------------------------------------------------------------------
function initVolunteeringFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const volunteerCards = document.querySelectorAll('.volunteer-card');
    if (!filterButtons.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            filterButtons.forEach(btn => btn.setAttribute('aria-pressed', 'false'));
            button.setAttribute('aria-pressed', 'true');

            volunteerCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const shouldShow = filter === 'all' || category === filter;
                card.style.display = shouldShow ? 'grid' : 'none';
                if (shouldShow) {
                    card.classList.add('fade-in');
                } else {
                    card.classList.remove('fade-in');
                }
            });
        });
    });
}

function initDonationButtons() {
    const donationButtons = document.querySelectorAll('.donation-card [data-amount]');
    if (!donationButtons.length) return;

    donationButtons.forEach(button => {
        button.addEventListener('click', () => {
            const amount = button.getAttribute('data-amount');
            const siblings = button.parentElement?.querySelectorAll('[data-amount]');
            siblings?.forEach(btn => btn.classList.remove('selected'));
            button.classList.add('selected');

            if (amount === 'custom') {
                const value = prompt('Digite o valor da doação:');
                if (value && !isNaN(value) && parseFloat(value) > 0) {
                    showToast(`Valor personalizado: R$ ${parseFloat(value).toFixed(2)}`, 'info');
                }
            } else {
                showToast(`Valor selecionado: R$ ${amount}`, 'info');
            }
        });
    });
}

// ---------------------------------------------------------------------------
// Opções de cadastro
// ---------------------------------------------------------------------------
function initRegisterOptions() {
    const registerOptions = document.querySelectorAll('.register-option');
    if (!registerOptions.length) return;

    const voluntarioFields = document.getElementById('voluntarioFields');
    const doadorFields = document.getElementById('doadorFields');
    const organizacaoFields = document.getElementById('organizacaoFields');

    const fieldGroups = {
        voluntario: voluntarioFields,
        doador: doadorFields,
        organizacao: organizacaoFields,
    };

    Object.values(fieldGroups).forEach(fieldset => {
        if (!fieldset) return;
        const controls = fieldset.querySelectorAll('input, select, textarea');
        controls.forEach(control => {
            control.dataset.wasRequired = control.hasAttribute('required');
        });
    });

    const activateFieldset = targetType => {
        Object.entries(fieldGroups).forEach(([type, fieldset]) => {
            if (!fieldset) return;
            const shouldShow = type === targetType;
            fieldset.toggleAttribute('hidden', !shouldShow);

            const controls = fieldset.querySelectorAll('input, select, textarea');
            controls.forEach(control => {
                const wasRequired = control.dataset.wasRequired === 'true';
                if (shouldShow && wasRequired) {
                    control.setAttribute('required', 'required');
                } else {
                    control.removeAttribute('required');
                    if (!shouldShow) {
                        if (control.type === 'checkbox' || control.type === 'radio') {
                            control.checked = false;
                        } else {
                            control.value = '';
                        }
                        clearFieldError(control);
                    }
                }
            });
        });
    };

    activateFieldset('voluntario');

    registerOptions.forEach(option => {
        option.addEventListener('click', () => {
            const type = option.getAttribute('data-type');
            registerOptions.forEach(opt => {
                opt.classList.remove('active');
                opt.setAttribute('aria-pressed', 'false');
            });
            option.classList.add('active');
            option.setAttribute('aria-pressed', 'true');
            activateFieldset(type);
        });
    });
}

// ---------------------------------------------------------------------------
// Utilidades diversas
// ---------------------------------------------------------------------------
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            event.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}

function initAnimations() {
    const elements = document.querySelectorAll('.card, .hero, .section-header');
    if (!elements.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(element => observer.observe(element));
}

