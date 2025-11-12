// ============================================================================
// Módulo de filtros de voluntariado
// ----------------------------------------------------------------------------
// Aplica filtro por categoria aos cards de projetos de voluntariado e atualiza
// estado global para que outras funcionalidades possam consultar se necessário.
// ============================================================================

import { setState } from '../state.js';

export function initVolunteerFilters(root = document) {
    const filterButtons = root.querySelectorAll('[data-filter]');
    const volunteerCards = root.querySelectorAll('.volunteer-card');

    if (!filterButtons.length || !volunteerCards.length) {
        return;
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            setActiveFilter(filterButtons, filter);
            filtrarCards(volunteerCards, filter);
            setState('volunteerFilter', filter);
        });
    });
}

function setActiveFilter(buttons, activeFilter) {
    buttons.forEach(button => {
        const isActive = button.getAttribute('data-filter') === activeFilter;
        button.setAttribute('aria-pressed', String(isActive));
        button.classList.toggle('selected', isActive);
    });
}

function filtrarCards(cards, filter) {
    cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const shouldShow = filter === 'all' || category === filter;
        card.style.display = shouldShow ? 'grid' : 'none';
        card.classList.toggle('fade-in', shouldShow);
    });
}

