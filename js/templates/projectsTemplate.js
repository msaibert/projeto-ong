// ============================================================================
// Template e ciclo de montagem da rota "projects"
// ============================================================================

import {
    volunteerFilters,
    volunteerProjects,
    donationCampaigns,
    projectsImpact,
    testimonials
} from '../data/projectsData.js';

import { initVolunteerFilters } from '../modules/filters.js';
import { initDonationButtons } from '../modules/donations.js';
import { bindToastTriggers } from '../modules/feedback.js';

const renderVolunteerFilters = () => volunteerFilters.map((filter, index) => `
    <button
        class="tag"
        type="button"
        data-filter="${filter.id}"
        aria-pressed="${index === 0 ? 'true' : 'false'}">
        ${filter.label}
    </button>
`).join('');

const renderVolunteerCards = () => volunteerProjects.map(project => {
    const filter = volunteerFilters.find(item => item.id === project.category);
    const categoryLabel = filter ? filter.label : project.category;
    return `
    <article class="card volunteer-card" data-category="${project.category}">
        <div class="card-image">
            <img src="${project.image}" alt="${project.title}" width="400" height="250">
            <span class="badge badge-primary" style="position:absolute;top:16px;right:16px;">${categoryLabel}</span>
        </div>
        <div class="card-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="card-meta">
                ${project.tags.map(tag => `<span>${tag.label}</span>`).join('')}
            </div>
            <button class="btn btn-primary" type="button" data-toast="success">Candidatar-se</button>
        </div>
    </article>
`;
}).join('');

const renderDonationCards = () => donationCampaigns.map(campaign => `
    <article class="card donation-card${campaign.highlight ? ' featured' : ''}">
        <div class="card-image">
            <img src="${campaign.image}" alt="${campaign.title}" width="500" height="300">
            ${campaign.highlight ? '<span class="badge badge-warning" style="position:absolute;top:16px;right:16px;">Destaque</span>' : ''}
        </div>
        <div class="card-content">
            <h3>${campaign.title}</h3>
            <p>${campaign.description}</p>
            <div class="stack">
                <div style="background:var(--color-neutral-200);border-radius:999px;overflow:hidden;">
                    <div style="width:${campaign.progress}%;height:8px;background:linear-gradient(90deg,var(--color-primary-500),var(--color-primary-700));"></div>
                </div>
                <div class="flex flex-between">
                    <span>${campaign.collected}</span>
                    <span>${campaign.goal}</span>
                </div>
            </div>
            ${campaign.presetAmounts ? `
                <div class="flex flex-wrap" data-donation-options>
                    ${campaign.presetAmounts.map(amount => `
                        <button class="tag" type="button" data-amount="${amount}">R$ ${amount}</button>
                    `).join('')}
                    <button class="tag" type="button" data-amount="custom">Valor personalizado</button>
                </div>
            ` : ''}
            <button class="btn btn-primary btn-large" type="button" data-toast="success">Doar agora</button>
        </div>
    </article>
`).join('');

const renderImpactCards = () => projectsImpact.map(stat => `
    <div class="card col-span-12 sm:col-span-6 lg:col-span-3">
        <strong class="text-primary">${stat.value}</strong>
        <span>${stat.label}</span>
    </div>
`).join('');

const renderTestimonials = () => testimonials.map(testimonial => `
    <article class="card">
        <p class="text-muted">"${testimonial.quote}"</p>
        <div class="flex" style="align-items:center;">
            <img src="${testimonial.image}" alt="${testimonial.author}" width="60" height="60" style="border-radius:50%;">
            <div>
                <strong>${testimonial.author}</strong><br>
                <span class="text-muted">${testimonial.role}</span>
            </div>
        </div>
    </article>
`).join('');

export function renderProjects() {
    return `
        <section class="projects-hero py-80" aria-labelledby="projects-hero-title">
            <div class="container stack-lg text-center">
                <span class="badge badge-success">Portfólio atualizado mensalmente</span>
                <h1 id="projects-hero-title">Conheça nossos projetos</h1>
                <p>Transforme vidas contribuindo com tempo, conhecimento ou recursos financeiros.</p>
            </div>
        </section>

        <section class="section" aria-labelledby="volunteering-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="volunteering-title">Oportunidades de Voluntariado</h2>
                    <p>Filtros inteligentes ajudam você a encontrar o projeto ideal de acordo com suas habilidades.</p>
                </header>

                <div class="flex flex-wrap" data-volunteer-filters role="group" aria-label="Filtrar oportunidades de voluntariado">
                    ${renderVolunteerFilters()}
                </div>

                <div class="volunteering-grid">
                    ${renderVolunteerCards()}
                </div>
            </div>
        </section>

        <section class="section bg-neutral-50" aria-labelledby="donations-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="donations-title">Campanhas de Doação</h2>
                    <p>Contribua financeiramente com projetos que têm metas e prestações de contas transparentes.</p>
                </header>

                <div class="donations-grid">
                    ${renderDonationCards()}
                </div>
            </div>
        </section>

        <section class="section" aria-labelledby="impact-projects-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="impact-projects-title">Resultados Gerados</h2>
                    <p>Monitoramento contínuo com KPIs de impacto social.</p>
                </header>
                <div class="grid grid-12 gap-lg">
                    ${renderImpactCards()}
                </div>
            </div>
        </section>

        <section class="section bg-neutral-50" aria-labelledby="testimonials-title">
            <div class="container stack-lg">
                <header class="section-header">
                    <h2 id="testimonials-title">Depoimentos</h2>
                    <p>Histórias de quem já vivenciou experiências transformadoras.</p>
                </header>
                <div class="testimonials-grid">
                    ${renderTestimonials()}
                </div>
            </div>
        </section>
    `;
}

export function mountProjects(rootElement) {
    initVolunteerFilters(rootElement);
    initDonationButtons(rootElement);
    bindToastTriggers(rootElement);
}

