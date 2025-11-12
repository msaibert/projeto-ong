// ============================================================================
// Roteador SPA - gerenciamento de rotas baseadas em hash
// ----------------------------------------------------------------------------
// Controla qual template deve ser renderizado no contêiner principal e garante
// que a navegação seja atualizada visualmente conforme o usuário trafega entre
// as seções da aplicação sem recarregar a página.
// ============================================================================

import { routes } from './routes.js';
import { setState } from './state.js';

const DEFAULT_ROUTE = 'home';

/**
 * Retorna o nó principal da aplicação.
 * @returns {HTMLElement|null}
 */
const getAppContainer = () => document.getElementById('app');

export const router = {
    currentRoute: DEFAULT_ROUTE,

    /**
     * Inicializa listeners de hashchange e carrega a rota atual.
     */
    init() {
        window.addEventListener('hashchange', () => this.handleRouteChange());
        window.addEventListener('load', () => this.handleRouteChange());
        this.handleRouteChange();
    },

    /**
     * Interpreta o hash da URL e aciona a navegação.
     */
    handleRouteChange() {
        const hash = window.location.hash.replace('#/', '').trim();
        const targetRoute = hash || DEFAULT_ROUTE;
        this.navigate(targetRoute);
    },

    /**
     * Renderiza a rota informada e executa o ciclo de montagem.
     * @param {string} routeName
     */
    navigate(routeName) {
        const app = getAppContainer();
        if (!app) {
            return;
        }

        const routeConfig = routes[routeName] || routes[DEFAULT_ROUTE];

        app.setAttribute('aria-busy', 'true');
        app.innerHTML = routeConfig.template();
        app.setAttribute('aria-busy', 'false');

        if (typeof routeConfig.onMount === 'function') {
            routeConfig.onMount(app);
        }

        this.currentRoute = routeName;
        setState('currentRoute', this.currentRoute);
        this.updateActiveNav(routeName);

        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (typeof app.focus === 'function') {
            try {
                app.focus({ preventScroll: true });
            } catch (error) {
                app.focus();
            }
        }
    },

    /**
     * Atualiza atributos ARIA e estados visuais dos links de navegação.
     * @param {string} routeName
     */
    updateActiveNav(routeName) {
        const navLinks = document.querySelectorAll('[data-route]');
        navLinks.forEach(link => {
            const isActive = link.getAttribute('data-route') === routeName;
            if (isActive) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }
};

