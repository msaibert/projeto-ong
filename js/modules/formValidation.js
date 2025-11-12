// ============================================================================
// Biblioteca de validação de formulários
// ----------------------------------------------------------------------------
// Provê validações semânticas, feedback visual e utilitários para reutilizar
// em diferentes formulários da aplicação.
// ============================================================================

/**
 * Configura listeners de validação para o formulário informado.
 * @param {HTMLFormElement} form
 * @param {{ onSubmit?: (data: Record<string, string>, form: HTMLFormElement) => void }} [options]
 * @returns {{ clearErrors: () => void, validate: () => boolean }}
 */
export function setupFormValidation(form, options = {}) {
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));

    fields.forEach(field => {
        field.addEventListener('blur', () => validateField(field));
        field.addEventListener('input', () => clearFieldError(field));
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        const isValid = validateForm(form);
        if (isValid) {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            options.onSubmit?.(data, form);
        }
    });

    return {
        clearErrors: () => clearFormErrors(form),
        validate: () => validateForm(form)
    };
}

/**
 * Valida todos os campos marcados como required do formulário.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
export function validateForm(form) {
    let isValid = true;
    const requiredFields = Array.from(form.querySelectorAll('[required]'));

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    return isValid;
}

/**
 * Valida um campo individual conforme suas regras.
 * @param {HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement} field
 * @returns {boolean}
 */
export function validateField(field) {
    const value = (field.value || '').trim();
    let errorMessage = '';
    let isValid = true;

    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Este campo é obrigatório';
    }

    if (isValid && value) {
        const validator = field.dataset.validator || field.name;
        switch (validator) {
            case 'email':
                if (!isValidEmail(value)) {
                    isValid = false;
                    errorMessage = 'Digite um e-mail válido';
                }
                break;
            case 'cpf':
                if (!isValidCPF(value)) {
                    isValid = false;
                    errorMessage = 'Digite um CPF válido';
                }
                break;
            case 'telefone':
                if (!isValidPhone(value)) {
                    isValid = false;
                    errorMessage = 'Digite um telefone válido';
                }
                break;
            case 'cep':
                if (!isValidCEP(value)) {
                    isValid = false;
                    errorMessage = 'Digite um CEP válido';
                }
                break;
            case 'cnpj':
                if (!isValidCNPJ(value)) {
                    isValid = false;
                    errorMessage = 'Digite um CNPJ válido';
                }
                break;
            case 'dataNascimento':
                if (!isValidBirthDate(value)) {
                    isValid = false;
                    errorMessage = 'Você deve ter pelo menos 14 anos';
                }
                break;
            default:
                if (field.pattern) {
                    const regex = new RegExp(field.pattern);
                    if (!regex.test(value)) {
                        isValid = false;
                        errorMessage = field.title || 'Valor inválido';
                    }
                }
        }
    }

    if (isValid) {
        clearFieldError(field);
    } else {
        showFieldError(field, errorMessage);
    }

    return isValid;
}

/**
 * Remove todas as mensagens de erro do formulário.
 * @param {HTMLFormElement} form
 */
export function clearFormErrors(form) {
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(message => message.remove());

    const errorFields = form.querySelectorAll('.error');
    errorFields.forEach(field => field.classList.remove('error'));
    form.querySelectorAll('[aria-invalid="true"]').forEach(field => field.removeAttribute('aria-invalid'));
}

/**
 * Exibe mensagem de erro próxima ao campo.
 * @param {HTMLElement} field
 * @param {string} message
 */
function showFieldError(field, message) {
    clearFieldError(field);
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');

    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.setAttribute('role', 'alert');

    field.parentElement.appendChild(errorElement);
}

/**
 * Remove feedback de erro do campo.
 * @param {HTMLElement} field
 */
export function clearFieldError(field) {
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

// ---------------------------------------------------------------------------
// Validadores auxiliares
// ---------------------------------------------------------------------------

const isValidEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPhone = phone => /^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(phone);
const isValidCEP = cep => /^\d{5}-\d{3}$/.test(cep);

function isValidBirthDate(dateString) {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) {
        return false;
    }
    const today = new Date();
    const minDate = new Date(today.getFullYear() - 14, today.getMonth(), today.getDate());
    return date <= minDate;
}

function isValidCPF(cpf) {
    const sanitized = cpf.replace(/\D/g, '');
    if (sanitized.length !== 11 || /^(\d)\1{10}$/.test(sanitized)) {
        return false;
    }

    let sum = 0;
    for (let i = 0; i < 9; i += 1) {
        sum += parseInt(sanitized.charAt(i), 10) * (10 - i);
    }
    let remainder = 11 - (sum % 11);
    if (remainder >= 10) remainder = 0;
    if (remainder !== parseInt(sanitized.charAt(9), 10)) return false;

    sum = 0;
    for (let i = 0; i < 10; i += 1) {
        sum += parseInt(sanitized.charAt(i), 10) * (11 - i);
    }
    remainder = 11 - (sum % 11);
    if (remainder >= 10) remainder = 0;
    return remainder === parseInt(sanitized.charAt(10), 10);
}

function isValidCNPJ(cnpj) {
    const sanitized = cnpj.replace(/\D/g, '');
    if (sanitized.length !== 14 || /^(\d)\1{13}$/.test(sanitized)) {
        return false;
    }

    let length = sanitized.length - 2;
    let numbers = sanitized.substring(0, length);
    const digits = sanitized.substring(length);
    let sum = 0;
    let pos = length - 7;

    for (let i = length; i >= 1; i -= 1) {
        sum += numbers.charAt(length - i) * pos;
        pos -= 1;
        if (pos < 2) pos = 9;
    }

    let result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    if (result !== parseInt(digits.charAt(0), 10)) {
        return false;
    }

    length += 1;
    numbers = sanitized.substring(0, length);
    sum = 0;
    pos = length - 7;

    for (let i = length; i >= 1; i -= 1) {
        sum += numbers.charAt(length - i) * pos;
        pos -= 1;
        if (pos < 2) pos = 9;
    }

    result = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    return result === parseInt(digits.charAt(1), 10);
}

