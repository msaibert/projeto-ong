// ============================================================================
// Módulo específico do formulário de cadastro
// ----------------------------------------------------------------------------
// Configura alternância entre perfis (voluntário, doador, organização),
// validação completa dos campos, máscaras de entrada e feedback visual.
// ============================================================================

import { setupFormValidation } from './formValidation.js';
import { showToast } from './feedback.js';
import { getState, resetRegisterState, setState } from '../state.js';

const VIA_CEP_URL = 'https://viacep.com.br/ws';

export function initRegisterForm(root = document) {
    const form = root.querySelector('#registerForm');
    const optionsContainer = root.querySelector('[data-register-options]');
    const clearButton = root.querySelector('#limparFormulario');

    if (!form || !optionsContainer) {
        return;
    }

    const { clearErrors } = setupFormValidation(form, {
        onSubmit: async (data) => {
            showToast('Formulário enviado com sucesso!', 'success');
            console.table(data);
            form.reset();
            clearErrors();
            resetRegisterState();
            const defaultType = getState('registerType');
            updateButtons(defaultType);
            toggleRegisterSections(root, defaultType);
        }
    });

    const updateButtons = initRegisterOptions(optionsContainer, root);
    initInputMasks(form);

    if (clearButton) {
        clearButton.addEventListener('click', () => {
            form.reset();
            clearErrors();
            showToast('Formulário limpo com sucesso!', 'info');
            resetRegisterState();
            const defaultType = getState('registerType');
            updateButtons(defaultType);
            toggleRegisterSections(root, defaultType);
        });
    }

    const initialType = getState('registerType') || 'voluntario';
    updateButtons(initialType);
    toggleRegisterSections(root, initialType);
}

function initRegisterOptions(container, root) {
    const buttons = container.querySelectorAll('.register-option');

    const updateButtons = selectedType => {
        buttons.forEach(button => {
            const isActive = button.getAttribute('data-type') === selectedType;
            button.classList.toggle('active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    };

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedType = button.getAttribute('data-type');
            updateButtons(selectedType);
            setState('registerType', selectedType);
            toggleRegisterSections(root, selectedType);
        });
    });

    return updateButtons;
}

function toggleRegisterSections(root, activeType) {
    const sections = root.querySelectorAll('[data-register-section]');
    sections.forEach(section => {
        const type = section.getAttribute('data-register-section');
        const shouldShow = type === activeType;
        section.toggleAttribute('hidden', !shouldShow);

        const controls = section.querySelectorAll('[data-required="true"]');
        controls.forEach(control => {
            if (shouldShow) {
                control.setAttribute('required', 'required');
            } else {
                control.removeAttribute('required');
                control.value = '';
                clearErrorFeedback(control);
            }
        });
    });
}

function clearErrorFeedback(control) {
    control.classList.remove('error');
    control.removeAttribute('aria-invalid');
    const errorMessage = control.parentElement.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function initInputMasks(form) {
    const cpfInput = form.querySelector('#cpf');
    if (cpfInput) {
        cpfInput.addEventListener('input', event => {
            let value = event.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            event.target.value = value;
        });
    }

    const telefoneInput = form.querySelector('#telefone');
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

    const cepInput = form.querySelector('#cep');
    if (cepInput) {
        cepInput.addEventListener('input', async event => {
            let value = event.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            event.target.value = value;

            if (value.length === 9) {
                await buscarEnderecoPorCEP(value, form);
            }
        });
    }

    const cnpjInput = form.querySelector('#cnpj');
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

async function buscarEnderecoPorCEP(cep, form) {
    try {
        const response = await fetch(`${VIA_CEP_URL}/${cep.replace(/\D/g, '')}/json/`);
        const data = await response.json();

        if (!data.erro) {
            form.querySelector('#logradouro').value = data.logradouro || '';
            form.querySelector('#bairro').value = data.bairro || '';
            form.querySelector('#cidade').value = data.localidade || '';
            form.querySelector('#estado').value = data.uf || '';
            showToast('Endereço preenchido automaticamente!', 'success');
        } else {
            showToast('CEP não encontrado. Preencha manualmente.', 'warning');
        }
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        showToast('Erro ao buscar CEP. Tente novamente mais tarde.', 'danger');
    }
}

