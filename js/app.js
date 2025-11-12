// ============================================================================
// Ponto de entrada da aplicação SPA da Plataforma ONG
// ----------------------------------------------------------------------------
// Responsável por inicializar a navegação, feedback visual e roteamento das
// páginas dinâmicas renderizadas em tempo de execução.
// ============================================================================

import { initNavigation } from './modules/navigation.js';
import { initFeedbackSystem } from './modules/feedback.js';
import { initThemeControls } from './modules/theme.js';
import { router } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
    initFeedbackSystem();
    initThemeControls();
    initNavigation();
    router.init();
});

