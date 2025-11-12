// ============================================================================
// Dados da rota "home" - informações exibidas na página inicial
// ============================================================================

export const heroContent = {
    badge: 'Plataforma líder no terceiro setor',
    title: 'Transformando vidas através da solidariedade',
    description: 'Conectamos ONGs, voluntários e doadores em uma rede colaborativa que potencializa o impacto social em todo o Brasil.'
};

export const valuesList = [
    {
        title: 'Missão',
        description: 'Promover o desenvolvimento social sustentável conectando organizações, voluntários dedicados e doadores comprometidos.'
    },
    {
        title: 'Visão',
        description: 'Ser a principal plataforma digital do Brasil para o terceiro setor, ampliando o alcance de iniciativas com transparência e tecnologia.'
    },
    {
        title: 'Valores',
        items: [
            'Transparência: prestação de contas contínua para toda a comunidade.',
            'Solidariedade: incentivo ao cuidado coletivo e apoio mútuo.',
            'Inovação: uso de tecnologia para potencializar o impacto social.',
            'Sustentabilidade: projetos duradouros e responsáveis.'
        ]
    }
];

export const aboutStats = [
    { value: '500+', label: 'ONGs cadastradas' },
    { value: '10k+', label: 'Voluntários ativos' },
    { value: '75%', label: 'Projetos financiados' },
    { value: '25', label: 'Estados alcançados' }
];

export const teamMembers = [
    {
        name: 'Maria Silva',
        role: 'Diretora Executiva',
        bio: '15 anos de experiência em gestão de ONGs e desenvolvimento social.',
        image: '../images/maria-silva.jpg',
        badge: 'badge-primary'
    },
    {
        name: 'João Santos',
        role: 'Coordenador de Projetos',
        bio: 'Especialista em captação de recursos e gestão de voluntários.',
        image: '../images/joao-santos.jpg',
        badge: 'badge-secondary'
    },
    {
        name: 'Ana Costa',
        role: 'Comunicação',
        bio: 'Responsável pela comunicação digital e engajamento nas redes sociais.',
        image: '../images/ana-costa.jpg',
        badge: 'badge-success'
    }
];

export const timelineEvents = [
    { year: '2020', title: 'Fundação', description: 'Criação da Plataforma ONG para digitalizar o terceiro setor.' },
    { year: '2021', title: 'Lançamento', description: 'Primeira versão com 50 ONGs ativas e recursos de voluntariado.' },
    { year: '2022', title: 'Expansão', description: 'Implementação de pagamentos e campanhas de doação recorrentes.' },
    { year: '2023', title: 'Reconhecimento', description: 'Prêmio de melhor plataforma social do Brasil.' }
];

export const reportsCards = [
    {
        title: 'Relatório Anual 2023',
        description: 'Análise completa das atividades, resultados e investimentos sociais do último ano.',
        tags: ['PDF', 'Atualizado'],
        actionLabel: 'Baixar PDF'
    },
    {
        title: 'Prestação de Contas',
        description: 'Relatórios mensais com todos os recursos captados e distribuídos.',
        tags: ['Mensal', 'Transparência'],
        actionLabel: 'Ver detalhes'
    },
    {
        title: 'Impacto Social',
        description: 'Métricas detalhadas por região e causa apoiada.',
        tags: ['Dashboard', 'KPIs'],
        actionLabel: 'Ver métricas'
    }
];

export const impactStats = [
    { value: '2.500+', label: 'Vidas transformadas' },
    { value: '150+', label: 'Projetos apoiados' },
    { value: 'R$ 500k+', label: 'Recursos captados' },
    { value: '25', label: 'Cidades atendidas' }
];

export const alertExamples = [
    {
        type: 'success',
        title: 'Cadastro confirmado',
        message: 'Seu perfil está aprovado para participar de novos projetos.',
        icon: '✅'
    },
    {
        type: 'info',
        title: 'Nova atualização',
        message: 'Uma ONG adicionou informações ao projeto que você acompanha.',
        icon: 'ℹ️'
    },
    {
        type: 'warning',
        title: 'Pendência',
        message: 'Finalize o envio de documentos para confirmar sua participação.',
        icon: '⚠️'
    }
];

export const badgeExamples = ['Educação', 'Saúde', 'Meio ambiente', 'Emergencial'];

export const tagExamples = ['Presencial', 'Remoto', 'Recorrente', 'Pontual'];

export const toastExamples = [
    { type: 'success', label: 'Sucesso' },
    { type: 'info', label: 'Informação' },
    { type: 'warning', label: 'Aviso' },
    { type: 'danger', label: 'Erro' }
];

