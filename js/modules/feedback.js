// ============================================================================
// Sistema de feedback visual (toasts)
// ----------------------------------------------------------------------------
// Responsável por exibir notificações temporárias e associá-las a botões com
// o atributo data-toast. Mantém uma pilha única no documento.
// ============================================================================

let toastStackElement = null;
const TOAST_DURATION = 5000;

/**
 * Inicializa a pilha de toasts a partir do DOM.
 */
export function initFeedbackSystem() {
    toastStackElement = document.getElementById('toastStack');
}

/**
 * Associa eventos de clique nos elementos que possuem data-toast.
 * @param {ParentNode} root
 */
export function bindToastTriggers(root = document) {
    const triggers = root.querySelectorAll('[data-toast]');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const type = trigger.getAttribute('data-toast') || 'info';
            const message = trigger.getAttribute('data-toast-message') || gerarMensagemPadrao(type);
            showToast(message, type);
        });
    });
}

/**
 * Exibe um toast na pilha.
 * @param {string} message
 * @param {'success'|'info'|'warning'|'danger'} type
 */
export function showToast(message, type = 'info') {
    if (!toastStackElement) {
        initFeedbackSystem();
    }

    if (!toastStackElement) {
        return;
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <span>${message}</span>
        <button type="button" aria-label="Fechar notificação">Fechar</button>
    `;

    const closeButton = toast.querySelector('button');
    closeButton.addEventListener('click', () => toast.remove());

    toastStackElement.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, TOAST_DURATION);
}

function gerarMensagemPadrao(type) {
    switch (type) {
        case 'success':
            return 'Ação realizada com sucesso!';
        case 'warning':
            return 'Verifique as informações antes de continuar.';
        case 'danger':
            return 'Ocorreu um erro ao processar a ação.';
        default:
            return 'Aqui está a informação solicitada.';
    }
}

