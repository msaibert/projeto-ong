// ============================================================================
// Estado global simples da aplicação
// ----------------------------------------------------------------------------
// Centraliza informações compartilhadas entre módulos (rota atual, filtros,
// tipo de cadastro selecionado etc.) para evitar espalhar variáveis globais.
// ============================================================================

const appState = {
    currentRoute: 'home',
    volunteerFilter: 'all',
    registerType: 'voluntario'
};

/**
 * Atualiza uma chave do estado global.
 * @param {keyof typeof appState} key
 * @param {*} value
 */
export function setState(key, value) {
    if (Object.prototype.hasOwnProperty.call(appState, key)) {
        appState[key] = value;
    }
}

/**
 * Obtém o valor atual de uma chave do estado global.
 * @param {keyof typeof appState} key
 * @returns {*}
 */
export function getState(key) {
    return appState[key];
}

/**
 * Reseta o estado associado ao formulário de cadastro.
 */
export function resetRegisterState() {
    appState.registerType = 'voluntario';
}

