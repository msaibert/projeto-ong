# Plataforma ONG – SPA Responsiva com JavaScript Modular

## 📋 Visão Geral

Aplicação web **100% dinâmica** construída com HTML, CSS e JavaScript puro. A interface estática da entrega anterior evoluiu para uma **Single Page Application (SPA)** com roteamento no cliente, templates dinâmicos, rendering condicional e validação completa de formulários — tudo sem usar frameworks.

> Repositório público no GitHub: **https://github.com/seu-usuario/plataforma-ong** (visibilidade confirmada como pública).

## 📁 Estrutura de Pastas

```
plataforma-ong/
├── css/
│   ├── base.css         # Design tokens (cores, tipografia, espaçamentos, breakpoints)
│   ├── layout.css       # Grid de 12 colunas, containers e layout responsivo
│   ├── components.css   # Header, cards, botões, toasts, modals, formulários etc.
│   └── utilities.css    # Helpers de espaçamento, animações e utilitários
├── html/
│   └── index.html       # Shell da SPA (header + <main id="app"> + footer)
├── images/              # Catálogo de imagens utilizado pelos templates
├── js/
│   ├── app.js           # Bootstrap (feedback, navegação, router)
│   ├── router.js        # Roteador hash-based (SPA)
│   ├── routes.js        # Mapa de rotas → template/onMount
│   ├── state.js         # Estado global compartilhado
│   ├── data/            # Dados estruturados por rota
│   │   ├── homeData.js
│   │   ├── projectsData.js
│   │   └── registerData.js
│   ├── modules/         # Funcionalidades isoladas (modals, toasts, filtros, validação...)
│   │   ├── donations.js
│   │   ├── feedback.js
│   │   ├── filters.js
│   │   ├── formValidation.js
│   │   ├── modals.js
│   │   ├── navigation.js
│   │   └── registerForm.js
│   └── templates/       # Templates e rotinas de montagem por rota
│       ├── homeTemplate.js
│       ├── projectsTemplate.js
│       └── registerTemplate.js
└── README.md
```

## 🧠 Arquitetura SPA

- **Roteamento hash-based** (`#/home`, `#/projects`, `#/register`) renderiza conteúdo sem recarregar a página.
- **Templates dinâmicos**: cada rota expõe `template()` (HTML) + `onMount()` (bindings específicos).
- **Estado global** (arquivo `state.js`) para rota ativa, filtros e tipo de cadastro.
- **Renderização condicional**: seções e componentes só existem enquanto a rota estiver ativa.
- **Manipulação avançada do DOM** com template literals, `dataset`, `aria-*` e reutilização de componentes.

## 🔁 Funcionalidades Interativas

- Menu mobile acessível com `aria-expanded` e fechamento automático após navegação.
- Modais reaproveitáveis com backdrop, foco gerenciado e fechamento via tecla `Esc`.
- Toasts dinâmicos com pilha única, timeout automático e botão de fechamento.
- Filtros de voluntariado e cards animados com base na categoria selecionada.
- Sistema de doação com valores pré-definidos, opção customizada e feedback visual imediato.
- Formulário inteligente:
  - Alternância entre perfis (voluntário, doador, organização) com campos condicionais.
  - Máscaras para CPF, CNPJ, telefone e CEP.
  - Consulta ViaCEP para preenchimento automático do endereço.
  - Validações avançadas (regex + algoritmos CPF/CNPJ + idade mínima).

## ♿ Acessibilidade e UX

- Estrutura semântica (`header`, `nav`, `main`, `section`, `article`, `footer`).
- `aria-live` no contêiner principal, `aria-modal`, `aria-pressed`, `aria-busy` e foco visível.
- Feedback textual e visual consistente para campos inválidos (`aria-invalid` + `.error`).
- Toasts e modais possuem roles apropriados e são lidos por leitores de tela.

## ▶️ Como Executar e Testar

1. **Clone ou baixe** o repositório público.
2. **Suba um servidor local simples** (necessário porque o projeto usa módulos ES). Exemplos:
   - VS Code Live Server
   - `npx serve .` (Node.js)
   - `python -m http.server 8000` (Python 3)
3. Acesse `http://localhost:8000/html/index.html` (ajuste porta conforme o servidor escolhido).
4. Navegue pelas rotas via hash:
   - `#/home` – hero, timeline, relatórios, biblioteca de componentes.
   - `#/projects` – filtros dinâmicos, cards de voluntariado e campanhas de doação.
   - `#/register` – formulário completo com validação e feedback.
5. Testes sugeridos:
   - Abrir/fechar o menu hambúrguer em diferentes breakpoints.
   - Disparar modais e toasts (incluindo o botão “Confirmar” do modal de voluntariado).
   - Trocar filtros de voluntariado e observar os cards sendo re-renderizados.
   - Selecionar valores de doação, usar “Valor personalizado” e conferir o toast.
   - Alternar perfis no cadastro, preencher dados inválidos, testar máscaras e ViaCEP.
   - Experimentar os breakpoints (360px, 480px, 768px, 1024px, 1280px+) no DevTools.

## ✅ Checklist da Entrega III

- [x] SPA com roteamento e atualização de conteúdo sem recarregar a página.
- [x] Templates dinâmicos e renderização condicional controladas por JavaScript.
- [x] Manipulação avançada do DOM (filtros, cards, modais, toasts, formulários).
- [x] Validações completas com feedback visual e algoritmos de consistência (CPF/CNPJ, CEP, telefone, idade mínima).
- [x] Código JavaScript totalmente modular (`js/modules`, `js/templates`, `js/data`).
- [x] Uso exclusivo de HTML, CSS e JS puro, mantendo o design system da entrega anterior.
- [x] README atualizado com instruções, funcionalidades interativas e reforço do link público.

## 🚀 Próximos Passos (sugestões)

- Integrar APIs reais para projetos e campanhas (CMS / headless).
- Adicionar testes automatizados (Lighthouse, axe-core, Jest para validações).
- Persistir rascunhos do cadastro com LocalStorage.
- Evoluir o design system para documentação viva (Storybook ou Style Dictionary).

---

Projeto desenvolvido com foco em boas práticas de acessibilidade, UX e arquitetura front-end moderna. Pronto para publicação como repositório público no GitHub.*** End Patch

