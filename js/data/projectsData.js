// ============================================================================
// Dados da rota "projects" - oportunidades, campanhas e depoimentos
// ============================================================================

export const volunteerFilters = [
    { id: 'all', label: 'Todos' },
    { id: 'educacao', label: 'Educação' },
    { id: 'saude', label: 'Saúde' },
    { id: 'meio-ambiente', label: 'Meio Ambiente' },
    { id: 'social', label: 'Assistência Social' }
];

export const volunteerProjects = [
    {
        id: 'alfabetizacao-digital',
        title: 'Alfabetização Digital para Crianças',
        description: 'Ensine informática básica para crianças de 8 a 12 anos em comunidades carentes. Aulas aos sábados das 9h às 12h.',
        category: 'educacao',
        image: '../images/educacao-digital.jpg',
        tags: [
            { label: 'São Paulo/SP' },
            { label: '3 meses' },
            { label: '5 vagas' }
        ]
    },
    {
        id: 'vacinacao-comunitaria',
        title: 'Campanha de Vacinação Comunitária',
        description: 'Ajude na organização e aplicação de vacinas em comunidades vulneráveis. Treinamento fornecido pela equipe médica.',
        category: 'saude',
        image: '../images/vacinacao.jpg',
        tags: [
            { label: 'Rio de Janeiro/RJ' },
            { label: '1 mês' },
            { label: '8 vagas' }
        ]
    },
    {
        id: 'reflorestamento-urbano',
        title: 'Reflorestamento Urbano',
        description: 'Participe do plantio de árvores nativas em áreas urbanas degradadas. Atividades aos domingos pela manhã.',
        category: 'meio-ambiente',
        image: '../images/reflorestamento.jpg',
        tags: [
            { label: 'Belo Horizonte/MG' },
            { label: '6 meses' },
            { label: '15 vagas' }
        ]
    },
    {
        id: 'distribuicao-alimentos',
        title: 'Distribuição de Alimentos',
        description: 'Organize e realize a entrega de cestas básicas para famílias em situação de vulnerabilidade social.',
        category: 'social',
        image: '../images/distribuicao-alimentos.jpg',
        tags: [
            { label: 'Salvador/BA' },
            { label: 'Contínuo' },
            { label: '10 vagas' }
        ]
    },
    {
        id: 'reforco-escolar',
        title: 'Reforço Escolar',
        description: 'Ofereça aulas de reforço em matemática e português para estudantes do ensino fundamental e médio.',
        category: 'educacao',
        image: '../images/reforco-escolar.jpg',
        tags: [
            { label: 'Recife/PE' },
            { label: '4 meses' },
            { label: '12 vagas' }
        ]
    },
    {
        id: 'acompanhamento-idosos',
        title: 'Acompanhamento de Idosos',
        description: 'Visite e acompanhe idosos em situação de isolamento social oferecendo companhia e cuidados básicos.',
        category: 'saude',
        image: '../images/acompanhamento-idosos.jpg',
        tags: [
            { label: 'Porto Alegre/RS' },
            { label: '6 meses' },
            { label: '6 vagas' }
        ]
    }
];

export const donationCampaigns = [
    {
        title: 'Emergência: Enchentes no Sul',
        description: 'Doações destinadas a alimentos, kits de higiene e materiais de reconstrução.',
        image: '../images/emergencia-enchentes.jpg',
        highlight: true,
        progress: 75,
        collected: 'R$ 75.000',
        goal: 'Meta: R$ 100.000',
        presetAmounts: [50, 100, 200]
    },
    {
        title: 'Biblioteca Comunitária',
        description: 'Ajude a construir uma biblioteca com acesso gratuito a livros e internet.',
        image: '../images/biblioteca-comunitaria.jpg',
        progress: 45,
        collected: 'R$ 22.500',
        goal: 'Meta: R$ 50.000'
    },
    {
        title: 'Equipamentos Médicos',
        description: 'Forneça equipamentos essenciais para postos de saúde comunitários.',
        image: '../images/equipamentos-medicos.jpg',
        progress: 30,
        collected: 'R$ 15.000',
        goal: 'Meta: R$ 50.000'
    },
    {
        title: 'Cestas Básicas',
        description: 'Garanta alimentação mensal para 100 famílias em vulnerabilidade.',
        image: '../images/cestas-basicas.jpg',
        progress: 60,
        collected: 'R$ 18.000',
        goal: 'Meta: R$ 30.000'
    }
];

export const projectsImpact = [
    { value: '2.500+', label: 'Vidas transformadas' },
    { value: '150+', label: 'Projetos ativos' },
    { value: 'R$ 500k+', label: 'Recursos captados' },
    { value: '25', label: 'Cidades atendidas' }
];

export const testimonials = [
    {
        quote: 'Participar como voluntária na Plataforma ONG mudou minha vida. Ver o sorriso das crianças aprendendo informática é indescritível!',
        author: 'Laura Silva',
        role: 'Voluntária - Projeto Alfabetização Digital',
        image: '../images/laura-silva.jpg'
    },
    {
        quote: 'A transparência da plataforma me deu confiança para doar. Sei exatamente onde meu dinheiro está sendo aplicado.',
        author: 'Roberto Costa',
        role: 'Doador - Campanha Emergência',
        image: '../images/roberto-costa.jpg'
    },
    {
        quote: 'A plataforma facilitou muito nossa captação de recursos e engajamento de voluntários. Recomendo!',
        author: 'Ana Mendes',
        role: 'Diretora - ONG Esperança',
        image: '../images/ana-mendes.jpg'
    }
];

