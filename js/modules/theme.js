// ============================================================================
// Módulo de gerenciamento de temas (claro, escuro e alto contraste)
// ============================================================================

const STORAGE_KEY = 'plataforma-ong:theme';

const themeLabels = {
    light: 'padrão claro',
    dark: 'modo escuro',
    'high-contrast': 'alto contraste'
};

/**
 * Inicializa o seletor de tema e aplica o tema persistido.
 */
export function initThemeControls() {
    const selector = document.getElementById('themeSelector');
    const resetButton = document.querySelector('[data-action="reset-theme"]');
    const announcement = document.getElementById('themeAnnouncement');

    if (!selector) {
        return;
    }

    const applyTheme = theme => {
        const value = theme || 'light';
        document.body.dataset.theme = value;
        selector.value = value;
    };

    const storedTheme = localStorage.getItem(STORAGE_KEY);
    if (storedTheme) {
        applyTheme(storedTheme);
    } else {
        applyTheme(detectSystemTheme());
    }

    selector.addEventListener('change', event => {
        const value = event.target.value;
        applyTheme(value);
        localStorage.setItem(STORAGE_KEY, value);
        announceChange(announcement, value);
    });

    resetButton?.addEventListener('click', () => {
        const fallback = detectSystemTheme();
        applyTheme(fallback);
        localStorage.setItem(STORAGE_KEY, fallback);
        announceChange(announcement, fallback);
        selector.focus();
    });
}

function detectSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function announceChange(region, theme) {
    if (!region) return;
    const label = themeLabels[theme] || theme;
    region.textContent = `Tema ${label} ativado.`;
    window.setTimeout(() => {
        region.textContent = '';
    }, 2000);
}

