# Plataforma ONG – Design System Responsivo

## 📋 Visão Geral

Aplicação web estática para divulgação de projetos sociais, captação de recursos e cadastro de voluntários. A entrega foi adaptada para contemplar um **design system consistente**, **grade responsiva de 12 colunas**, navegação avançada e componentes de interface reutilizáveis construídos apenas com **HTML5** e **CSS3 puros**.

## 📁 Estrutura de Pastas

```
plataforma-ong/
├── css/
│   ├── base.css         # Tokens do design system (cores, tipografia, espaçamento, breakpoints)
│   ├── layout.css       # Layout geral, containers e grid de 12 colunas
│   ├── components.css   # Componentes (header, navegação, cards, formulários, alerts, etc.)
│   └── utilities.css    # Utilitários e animações
├── html/
│   ├── index.html       # Página principal com overview, grid e biblioteca de componentes
│   ├── projetos.html    # Página de projetos, cards responsivos e campanhas de doação
│   └── cadastro.html    # Formulário completo com validações e feedback visual
├── images/              # Imagens utilizadas nas páginas
├── js/
│   └── main.js          # Navegação, modais, toasts, filtros e validações
└── README.md
```

> Abra o projeto iniciando por `html/index.html` para que os caminhos relativos funcionem corretamente.

## 🎨 Design System

- **Paleta com 10 cores** (primárias, secundárias, acento, feedbacks e neutros)
- **Tipografia** com hierarquia de 8 tamanhos (`--font-size-xs` até `--font-size-5xl`)
- **Espaçamento modular** documentado em `base.css` com valores 8, 16, 24, 32, 48 e 64px (e extensões)
- **Grade customizada de 12 colunas** (`.grid.grid-12`) com classes utilitárias de colunas responsivas (`.md:col-span-6`, `.lg:col-span-4`, etc.)
- **Breakpoints** definidos como variáveis (`--bp-xs`, `--bp-sm`, `--bp-md`, `--bp-lg`, `--bp-xl`, `--bp-2xl`) totalizando 6 pontos de corte (≥320px, 480px, 640px, 768px, 1024px, 1280px)
- **Tokens globais** para bordas, sombras e animações reutilizados em todos os componentes

## 🌐 Páginas e Leiautes

- `index.html`: hero responsivo, seções “Sobre”, timeline, relatórios, indicadores, biblioteca de **alerts, badges, tags, toasts e modals**
- `projetos.html`: cards com filtros por categoria usando Flexbox e Grid, campanhas de doação com barras de progresso e botões de valor
- `cadastro.html`: formulário dinâmico com fieldsets específicos por perfil (voluntário, doador, organização), máscaras, validação e feedback visual

Cada página utiliza a grade de 12 colunas e combina **CSS Grid** na estrutura principal com **Flexbox** para alinhamentos internos.

## 🧭 Navegação & Acessibilidade

- Cabeçalho sticky com menu principal, submenu dropdown e versão mobile via hambúrguer
- Dropdown acessível com `aria-expanded` e `aria-current`
- Fechamento automático no mobile ao selecionar links
- Modais e toasts com foco gerenciado, `aria-live` para feedbacks e atalhos de teclado (Esc)
- Regras de foco visível e `visually-hidden` para leitores de tela

## 🧱 Componentes Implementados

- **Botões** com todos os estados (`hover`, `focus`, `active`, `disabled`)
- **Cards responsivos** para equipe, voluntariado, doações, benefícios e depoimentos
- **Formulários** com feedback de validação, máscaras (CPF, CNPJ, telefone, CEP) e busca automática ViaCEP
- **Sistema de feedback**: alerts inline, toasts, modais e badges/tags
- **Badges** e **tags** em múltiplas variações de cor

Todos os componentes são modulados no diretório `css/` e documentados por comentários.

## 📱 Testar Responsividade

1. Abra `html/index.html` no navegador
2. Utilize as tools de desenvolvedor e teste os breakpoints:
   - 360px (mobile pequeno)
   - 480px (mobile landscape)
   - 640px (tablet vertical)
   - 768px (tablet horizontal)
   - 1024px (desktop padrão)
   - 1280px+ (desktop amplo)
3. Verifique:
   - Comportamento do menu (hambúrguer ↔ desktop)
   - Grade de 12 colunas ajustando cards e seções
   - Tamanhos tipográficos e espaçamentos adaptados
   - Abertura/fechamento de modais e toasts em diferentes tamanhos

## 🔧 Funcionalidades JS

- Navegação mobile, dropdown e smooth scrolling
- Modais com backdrop, toasts com pilha e expiração automática
- Filtros de voluntariado, seleção de valores de doação e feedback instantâneo
- Máscaras de CPF, CNPJ, telefone e CEP com busca ViaCEP
- Validação de formulário (HTML5 + regras personalizadas)
- Registro condicionado de campos por tipo de cadastro

## ♿ Boas Práticas de Acessibilidade

- Semântica HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Labels associados, `aria-live`, `aria-modal`, `aria-describedby` e `aria-pressed`
- Feedback textual e visual para estados de erro e sucesso
- Navegação por teclado com foco visível e gerenciamento dentro de modais

## ✅ Checklist de Requisitos Atendidos

- [x] Design system com variáveis, paleta ≥8 cores, tipografia e espaçamento modular
- [x] Grade customizada de 12 colunas + CSS Grid na estrutura principal
- [x] Flexbox para componentes internos e alinhamentos
- [x] Pelo menos 5 breakpoints responsivos
- [x] Leiautes distintos para conteúdo (hero, cards, formulários, biblioteca de componentes)
- [x] Menu responsivo com dropdown e hambúrguer
- [x] Cards, botões com estados, formulários com validação visual
- [x] Alerts, toasts, modals, badges/tags implementados
- [x] Organização em pastas (`html`, `css`, `js`, `images`) e CSS modular
- [x] README descrevendo testes de responsividade e documentação do design system

## 🚀 Próximos Passos (sugestões)

- Integrar dados reais via API
- Adicionar testes automatizados de acessibilidade
- Explorar transições adicionais para modais e toasts
- Converter o design system em documentação viva (Storybook/Nextra)

---

Desenvolvido para demonstrar boas práticas de **HTML + CSS puro** com foco em consistência visual, acessibilidade e responsividade. Utilize este repositório como base para evoluções futuras da plataforma.**
