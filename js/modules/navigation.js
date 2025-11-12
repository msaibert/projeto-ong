// ============================================================================
// Módulo de navegação responsiva
// ----------------------------------------------------------------------------
// Controla a abertura do menu mobile e garante que o menu seja fechado após a
// seleção de uma rota, mantendo a navegação acessível.
// ============================================================================

const DESKTOP_BREAKPOINT = 768;

export function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu [data-route], .nav-actions [data-route]');
    const mediaQuery = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`);

    if (!navToggle || !navMenu) {
        return;
    }

    const closeMenu = () => {
        navMenu.setAttribute('data-visible', 'false');
        navToggle.setAttribute('aria-expanded', 'false');
        resetHamburger(navToggle);
    };

    navToggle.addEventListener('click', () => {
        const isVisible = navMenu.getAttribute('data-visible') === 'true';
        navMenu.setAttribute('data-visible', String(!isVisible));
        navToggle.setAttribute('aria-expanded', String(!isVisible));
        toggleHamburger(navToggle, !isVisible);
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mediaQuery.matches) {
                closeMenu();
            }
        });
    });

    const handleBreakpoint = event => {
        if (event.matches) {
            navMenu.setAttribute('data-visible', 'true');
            navToggle.setAttribute('aria-expanded', 'false');
            resetHamburger(navToggle);
        } else {
            navMenu.setAttribute('data-visible', 'false');
        }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', handleBreakpoint);
    } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(handleBreakpoint);
    }

    handleBreakpoint(mediaQuery);
}

function toggleHamburger(button, isActive) {
    const bars = button.querySelectorAll('span');
    bars.forEach((bar, index) => {
        if (isActive) {
            if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 6px)';
            if (index === 1) bar.style.opacity = '0';
            if (index === 2) bar.style.transform = 'rotate(-45deg) translate(6px, -6px)';
        } else {
            bar.style.transform = '';
            bar.style.opacity = '1';
        }
    });
}

function resetHamburger(button) {
    const bars = button.querySelectorAll('span');
    bars.forEach(bar => {
        bar.style.transform = '';
        bar.style.opacity = '1';
    });
}

