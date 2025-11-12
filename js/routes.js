// ============================================================================
// Definição das rotas da aplicação SPA
// ============================================================================

import { renderHome, mountHome } from './templates/homeTemplate.js';
import { renderProjects, mountProjects } from './templates/projectsTemplate.js';
import { renderRegister, mountRegister } from './templates/registerTemplate.js';

export const routes = {
    home: {
        template: renderHome,
        onMount: mountHome
    },
    projects: {
        template: renderProjects,
        onMount: mountProjects
    },
    register: {
        template: renderRegister,
        onMount: mountRegister
    }
};

