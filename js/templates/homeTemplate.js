// ============================================================================
// Template e ciclo de montagem da rota "home"
// ============================================================================

import {
    heroContent,
    valuesList,
    aboutStats,
    teamMembers,
    timelineEvents,
    reportsCards,
    impactStats,
    alertExamples,
    badgeExamples,
    tagExamples,
    toastExamples
} from '../data/homeData.js';

import { bindModals } from '../modules/modals.js';
import { bindToastTriggers } from '../modules/feedback.js';

const renderValuesSection = () => {
    return valuesList.map(value => {
        if (value.items) {
            return `
                <header class="mt-24">
                    <h3 class="text-primary">${value.title}</h3>
                </header>
                <ul class="stack">
                    ${value.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            `;
        }

        return `
            <header class="${value.title !== valuesList[0].title ? 'mt-24' : ''}">
                <h3 class="text-primary">${value.title}</h3>
            </header>
            <p>${value.description}</p>
        `;
    }).join('');
};

const renderStatsCards = () => aboutStats.map(stat => `
    <div class="card col-span-12 sm:col-span-6">
        <strong class="text-primary">${stat.value}</strong>
        <span>${stat.label}</span>
    </div>
`).join('');

const renderTeamCards = () => teamMembers.map(member => `
    <article class="card text-center">
        <img src="${member.image}" alt="${member.name}" width="120" height="120" style="margin-inline:auto;border-radius:50%;">
        <div class="badge ${member.badge}" aria-label="Cargo">${member.role}</div>
        <h3>${member.name}</h3>
        <p>${member.bio}</p>
    </article>
`).join('');

const renderTimeline = () => timelineEvents.map(event => `
    <div class="card col-span-12 sm:col-span-6 lg:col-span-3">
        <span class="badge badge-primary">${event.year}</span>
        <h3>${event.title}</h3>
        <p>${event.description}</p>
    </div>
`).join('');

const renderReportCards = () => reportsCards.map(card => `
    <article class="card">
        <h3>${card.title}</h3>
        <p>${card.description}</p>
        <div class="card-meta">
            ${card.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <a class="btn btn-secondary" href="#" role="button">${card.actionLabel}</a>
    </article>
`).join('');

const renderImpactCards = () => impactStats.map(stat => `
    <div class="card col-span-12 sm:col-span-6 lg:col-span-3">
        <strong class="text-primary">${stat.value}</strong>
        <span>${stat.label}</span>
    </div>
`).join('');

const renderAlerts = () => alertExamples.map(alert => `
    <div class="alert alert-${alert.type}" role="alert">
        <span class="alert-icon" aria-hidden="true">${alert.icon}</span>
        <div class="alert-content">
            <span class="alert-title">${alert.title}</span>
            <p>${alert.message}</p>
        </div>
    </div>
`).join('');

export function renderHome() {
    return `
        <section class="hero py-80" aria-labelledby="home-hero-title">
            <div class="container grid grid-12 grid-align-center gap-lg">
                <div class="hero-content col-span-12 lg:col-span-7">
                    <span class="badge badge-secondary">${heroContent.badge}</span>
                    <h1 id="home-hero-title" class="mt-24">${heroContent.title}</h1>
                    <p class="mt-24">${heroContent.description}</p>
                    <div class="hero-actions">
                        <a href="#/projects" class="btn btn-primary" data-route="projects">Ver Projetos</a>
                        <a href="#/register" class="btn btn-secondary" data-route="register">Cadastrar-se</a>
                        <button class="btn btn-ghost" type="button" data-modal-trigger="impact-modal">Ver impacto</button>
                    </div>
                </div>
                <div class="hero-media col-span-12 lg:col-span-5">
                    <img src="../images/voluntariado-hero.jpg" alt="Voluntários atuando em projeto social" width="600" height="400">
                </div>
            </div>
        </section>

        <section class="section bg-neutral-50" aria-labelledby="about-title">
            <div class="container stack-lg">
                <div class="section-header">
                    <h2 id="about-title">Sobre Nossa Organização</h2>
                    <p>Somos a maior comunidade digital de apoio ao terceiro setor, facilitando conexões seguras entre quem quer ajudar e quem mais precisa.</p>
                </div>

                <div class="grid grid-12 gap-lg">
                    <article class="col-span-12 lg:col-span-7 stack">
                        ${renderValuesSection()}
                    </article>
                    <aside class="col-span-12 lg:col-span-5">
                        <div class="grid grid-12 gap-md">
                            ${renderStatsCards()}
                        </div>
                    </aside>
                </div>
            </div>
        </section>

        <section class="section" aria-labelledby="team-title">
            <div class="container stack-lg">
                <div class="section-header">
                    <h2 id="team-title">Nossa Equipe</h2>
                    <p>Profissionais dedicados à gestão, tecnologia e impacto social.</p>
                </div>
                <div class="team-grid">
                    ${renderTeamCards()}
                </div>
            </div>
        </section>

        <section class="section bg-neutral-50" aria-labelledby="history-title">
            <div class="container stack-lg">
                <div class="section-header">
                    <h2 id="history-title">Nossa Trajetória</h2>
                    <p>Evolução contínua ao lado de uma comunidade engajada.</p>
                </div>
                <div class="grid grid-12 gap-md">
                    ${renderTimeline()}
                </div>
            </div>
        </section>

        <section class="section" aria-labelledby="reports-title">
            <div class="container stack-lg">
                <div class="section-header">
                    <h2 id="reports-title">Relatórios e Transparência</h2>
                    <p>Transparência total com indicadores claros e atualizados.</p>
                </div>
                <div class="reports-grid">
                    ${renderReportCards()}
                </div>
            </div>
        </section>

        <section class="section bg-primary" aria-labelledby="impact-title">
            <div class="container">
                <header class="section-header">
                    <h2 id="impact-title">Nossos Números</h2>
                    <p>Indicadores atualizados com dados auditados a cada trimestre.</p>
                </header>
                <div class="grid grid-12 gap-lg">
                    ${renderImpactCards()}
                </div>
            </div>
        </section>

        <section class="section bg-neutral-50" id="componentes" aria-labelledby="components-title">
            <div class="container stack-lg">
                <div class="section-header">
                    <h2 id="components-title">Componentes de Interface</h2>
                    <p>Biblioteca de UI da plataforma com estados e feedbacks visuais.</p>
                </div>

                <div class="grid grid-12 gap-lg">
                    <div class="col-span-12 md:col-span-6 stack-lg">
                        <article class="card">
                            <h3>Alerts</h3>
                            <div class="stack">
                                ${renderAlerts()}
                            </div>
                        </article>

                        <article class="card">
                            <h3>Badges e Tags</h3>
                            <div class="flex flex-wrap">
                                ${badgeExamples.map((badge, index) => {
                                    const badgeClasses = ['badge-primary', 'badge-success', 'badge-warning', 'badge-danger'];
                                    return `<span class="badge ${badgeClasses[index % badgeClasses.length]}">${badge}</span>`;
                                }).join('')}
                            </div>
                            <div class="flex flex-wrap mt-16">
                                ${tagExamples.map(tag => `<span class="tag">${tag}</span>`).join('')}
                            </div>
                        </article>
                    </div>

                    <div class="col-span-12 md:col-span-6 stack-lg">
                        <article class="card">
                            <h3>Modal</h3>
                            <p>Exemplo de modal informativo com ações primária e secundária.</p>
                            <button class="btn btn-primary" type="button" data-modal-trigger="demo-modal">Abrir modal</button>
                        </article>

                        <article class="card">
                            <h3>Toasts</h3>
                            <p>Feedback breve para interações rápidas do usuário.</p>
                            <div class="flex flex-wrap">
                                ${toastExamples.map(toast => `
                                    <button class="btn btn-secondary" type="button" data-toast="${toast.type}">${toast.label}</button>
                                `).join('')}
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>

        ${renderHomeModals()}
    `;
}

function renderHomeModals() {
    return `
        <div class="modal-backdrop" data-modal="impact-modal" data-visible="false" role="dialog" aria-modal="true" aria-labelledby="impact-modal-title">
            <div class="modal">
                <header class="modal-header">
                    <div>
                        <h3 id="impact-modal-title">Impacto em tempo real</h3>
                        <p class="text-muted">Última atualização há 15 minutos</p>
                    </div>
                    <button class="modal-close" type="button" aria-label="Fechar modal" data-modal-close>×</button>
                </header>
                <div class="stack">
                    <p>A cada doação recebida, atualizamos nossos indicadores automaticamente. Acompanhe valores captados, número de famílias atendidas e cidades beneficiadas.</p>
                    <div class="badge badge-success">Dados auditados</div>
                </div>
                <footer class="modal-actions">
                    <button class="btn btn-secondary" type="button" data-modal-close>Fechar</button>
                    <a class="btn btn-primary" href="#/projects" data-route="projects">Conhecer projetos</a>
                </footer>
            </div>
        </div>

        <div class="modal-backdrop" data-modal="demo-modal" data-visible="false" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">
            <div class="modal">
                <header class="modal-header">
                    <div>
                        <h3 id="demo-modal-title">Convite para voluntariado</h3>
                        <p class="text-muted">Revise as informações antes de confirmar</p>
                    </div>
                    <button class="modal-close" type="button" aria-label="Fechar modal" data-modal-close>×</button>
                </header>
                <div class="stack">
                    <p>Você está prestes a se inscrever no projeto “Alfabetização Digital”. Informe sua disponibilidade e confirme a participação.</p>
                    <div class="flex flex-wrap">
                        <span class="tag">Remoto</span>
                        <span class="tag">Sábados</span>
                        <span class="tag">Tecnologia</span>
                    </div>
                </div>
                <footer class="modal-actions">
                    <button class="btn btn-secondary" type="button" data-modal-close>Cancelar</button>
                    <button class="btn btn-primary" type="button" data-toast="success">Confirmar</button>
                </footer>
            </div>
        </div>
    `;
}

export function mountHome(rootElement) {
    bindModals(rootElement);
    bindToastTriggers(rootElement);
}

