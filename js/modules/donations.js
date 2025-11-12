// ============================================================================
// Módulo de seleção de valores de doação
// ----------------------------------------------------------------------------
// Permite escolher rapidamente valores sugeridos ou inserir um valor customizado,
// emitindo feedback visual sobre a escolha realizada.
// ============================================================================

import { showToast } from './feedback.js';

export function initDonationButtons(root = document) {
    const optionGroups = root.querySelectorAll('[data-donation-options]');

    optionGroups.forEach(group => {
        group.addEventListener('click', event => {
            const target = event.target.closest('[data-amount]');
            if (!target) {
                return;
            }

            const amount = target.getAttribute('data-amount');
            marcarOpcaoSelecionada(group, target);

            if (amount === 'custom') {
                const valorPersonalizado = prompt('Digite o valor da doação:');
                if (valorPersonalizado && !Number.isNaN(Number(valorPersonalizado)) && Number(valorPersonalizado) > 0) {
                    showToast(`Valor personalizado: R$ ${Number(valorPersonalizado).toFixed(2)}`, 'info');
                }
            } else {
                showToast(`Valor selecionado: R$ ${amount}`, 'info');
            }
        });
    });
}

function marcarOpcaoSelecionada(group, selectedButton) {
    const buttons = group.querySelectorAll('[data-amount]');
    buttons.forEach(button => button.classList.remove('selected'));
    selectedButton.classList.add('selected');
}

