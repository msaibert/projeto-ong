// ============================================================================
// Módulo de gerenciamento de modais
// ----------------------------------------------------------------------------
// Habilita abertura, fechamento e foco automático das janelas modais definidas
// com data-modal-trigger e data-modal. Compatível com conteúdos recriados via SPA.
// ============================================================================

let activeModal = null;
let escapeListenerBound = false;

export function bindModals(root = document) {
    const triggers = root.querySelectorAll('[data-modal-trigger]');
    const modals = root.querySelectorAll('.modal-backdrop');

    if (!triggers.length || !modals.length) {
        return;
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const target = trigger.getAttribute('data-modal-trigger');
            openModal(target, root);
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', event => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });

        const closeButtons = modal.querySelectorAll('[data-modal-close]');
        closeButtons.forEach(button => {
            button.addEventListener('click', () => closeModal(modal));
        });
    });

    if (!escapeListenerBound) {
        document.addEventListener('keydown', handleEscape);
        escapeListenerBound = true;
    }
}

function openModal(id, root) {
    const modal = root.querySelector(`.modal-backdrop[data-modal="${id}"]`);
    if (!modal) {
        return;
    }

    modal.setAttribute('data-visible', 'true');
    activeModal = modal;
    document.body.style.overflow = 'hidden';

    const focusable = modal.querySelector('button, a, input, select, textarea');
    if (focusable) {
        focusable.focus();
    }
}

function closeModal(modal) {
    modal.setAttribute('data-visible', 'false');
    if (activeModal === modal) {
        activeModal = null;
    }
    document.body.style.overflow = '';
}

function handleEscape(event) {
    if (event.key === 'Escape' && activeModal) {
        closeModal(activeModal);
    }
}

