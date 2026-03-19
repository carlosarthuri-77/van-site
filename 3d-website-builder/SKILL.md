---
name: 3d-website-builder
description: Constrói sites profissionais com animações 3D scroll-driven, responsivos e multi-páginas usando HTML/CSS/JS puro. Use esta skill sempre que o usuário quiser criar um site com animações, construir um site profissional, montar um site responsivo, criar um site com scroll stopper, recriar/replicar um site existente com melhorias, adicionar páginas a um site, ou publicar um site no Vercel/GitHub. Também use quando mencionar "site 3D", "site com animação", "scroll stopper", "site responsivo", "montar site", "construir site", "landing page", "site para cliente", ou qualquer variação de criação de websites profissionais.
---

# 3D Website Builder

Skill para construir sites profissionais com animações scroll-driven, totalmente responsivos, multi-páginas, com identidade visual personalizada. Gera HTML/CSS/JS puro — sem frameworks, sem dependências, pronto para deploy.

## Quando usar

- Criar site novo do zero com animações
- Recriar/melhorar um site existente (a partir de HTML extraído)
- Adicionar scroll stopper com vídeo/imagem animada
- Criar múltiplas páginas mantendo design consistente
- Preparar site para publicação no Vercel/GitHub

## Entrada esperada

O usuário pode fornecer:
- **Identidade visual** (cores, logo, tipografia — pode vir de scraping com Firecrawl)
- **Assets visuais** (vídeo de transição, imagens 3D geradas previamente)
- **HTML de um site existente** (para recriar com melhorias)
- **Descrição do negócio** (nicho, público, objetivo do site)
- **Páginas desejadas** (home, sobre, depoimentos, equipe, contato, etc.)

Se informações estiverem faltando, pergunte:
1. Qual é o negócio e o objetivo do site? (vender, apresentar, captar leads)
2. Tem identidade visual? (cores, logo, fonte)
3. Tem assets visuais? (vídeo, imagens 3D)
4. Quais páginas precisa?
5. Tem um site de referência que gosta da estrutura?

## Processo de Construção

### Fase 1: Setup do Projeto

Crie a estrutura de arquivos:

```
site/
├── index.html          # Página principal
├── styles/
│   └── main.css        # CSS global + design system
├── scripts/
│   └── main.js         # Animações + interações
├── assets/
│   ├── images/         # Imagens e logos
│   └── videos/         # Vídeos de scroll stopper
└── pages/              # Páginas adicionais
    ├── about.html
    ├── testimonials.html
    └── team.html
```

### Fase 2: Design System

Antes de construir qualquer página, defina o design system baseado na identidade visual:

```css
:root {
  /* Cores da marca — adaptar conforme identidade visual fornecida */
  --color-primary: #XXXXXX;
  --color-secondary: #XXXXXX;
  --color-accent: #XXXXXX;
  --color-bg: #XXXXXX;
  --color-text: #XXXXXX;
  --color-text-light: #XXXXXX;

  /* Tipografia */
  --font-heading: 'XXXXX', sans-serif;
  --font-body: 'XXXXX', sans-serif;

  /* Espaçamento */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 8rem;

  /* Breakpoints (para referência nos media queries) */
  /* Mobile: < 768px */
  /* Tablet: 768px - 1024px */
  /* Desktop: > 1024px */
}
```

### Fase 3: Construção da Home (MVP)

A home page deve conter obrigatoriamente:

#### 3.1 — Hero com Scroll Stopper

```
┌─────────────────────────────────────┐
│  Logo                    Nav Menu   │
│                                     │
│       HEADLINE PRINCIPAL            │
│       Subtítulo de apoio            │
│                                     │
│       [ CTA BOTÃO ]                │
│                                     │
│   ┌─────────────────────────┐      │
│   │                         │      │
│   │   SCROLL STOPPER        │      │
│   │   (vídeo/animação 3D)   │      │
│   │                         │      │
│   └─────────────────────────┘      │
│                                     │
└─────────────────────────────────────┘
```

**Implementação do Scroll Stopper:**

Se o usuário forneceu um **vídeo de transição**:
```html
<div class="scroll-stopper">
  <video
    id="scrollVideo"
    src="assets/videos/transition.mp4"
    muted
    playsinline
    preload="auto"
  ></video>
</div>
```

```javascript
// Scroll-driven video playback
const video = document.getElementById('scrollVideo');
const scrollStopper = document.querySelector('.scroll-stopper');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      window.addEventListener('scroll', handleScroll);
    } else {
      window.removeEventListener('scroll', handleScroll);
    }
  });
}, { threshold: 0.1 });

observer.observe(scrollStopper);

function handleScroll() {
  const rect = scrollStopper.getBoundingClientRect();
  const scrollPercent = Math.max(0, Math.min(1,
    (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
  ));
  if (video.duration) {
    video.currentTime = scrollPercent * video.duration;
  }
}
```

Se forneceu **par de imagens** (montado + explodido):
```css
.scroll-stopper {
  position: relative;
  height: 100vh;
}
.scroll-stopper .img-assembled {
  position: absolute;
  opacity: 1;
  transition: opacity 0.3s ease;
}
.scroll-stopper .img-exploded {
  position: absolute;
  opacity: 0;
  transition: opacity 0.3s ease;
}
/* Controlled via JS on scroll */
```

#### 3.2 — Seções da Home

Após o hero, inclua seções padrão baseadas no tipo de negócio:

- **Números/Estatísticas** — animação de contagem ao entrar na viewport
- **Serviços/Features** — cards com ícones e breve descrição
- **Como Funciona** — 3-4 passos visuais
- **Depoimentos** — carousel ou grid de quotes
- **CTA Final** — chamada de ação repetida

#### 3.3 — Animações Essenciais

Inclua estas animações com Intersection Observer (sem bibliotecas):

```javascript
// Fade-in ao scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach(el => observer.observe(el));
};

// Counter animation para números
const animateCounters = () => {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString();
      }
    }, 16);
  });
};
```

### Fase 4: Responsividade

**Obrigatório** — todo site deve ser testável em 3 breakpoints:

```css
/* Mobile First */
.container { padding: 1rem; max-width: 100%; }
.nav-menu { display: none; } /* Hamburger no mobile */
.hero-content { text-align: center; }
.grid { grid-template-columns: 1fr; }

/* Tablet */
@media (min-width: 768px) {
  .container { padding: 2rem; max-width: 768px; margin: 0 auto; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .container { max-width: 1200px; }
  .nav-menu { display: flex; }
  .grid { grid-template-columns: repeat(3, 1fr); }
  .hero { display: grid; grid-template-columns: 1fr 1fr; }
}
```

**Menu Mobile (Hamburger):**
```javascript
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});
```

### Fase 5: Páginas Adicionais

Quando o usuário pedir mais páginas:

1. **Pergunte quais páginas** — sobre, depoimentos, equipe, contato, blog, serviços, etc.
2. **Mantenha o design system** — mesmas cores, fontes, espaçamentos, header/footer
3. **Navegação cross-link** — todas as páginas linkam entre si
4. **Cada página tem seu conteúdo único** mas compartilha header, footer e CSS

Template base para novas páginas:
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[Título da Página] — [Nome da Marca]</title>
  <meta name="description" content="[Meta description única]">
  <link rel="stylesheet" href="../styles/main.css">
  <link rel="stylesheet" href="../styles/[page-name].css">
</head>
<body>
  <!-- HEADER COMPARTILHADO -->
  <header>...</header>

  <!-- CONTEÚDO ÚNICO DA PÁGINA -->
  <main>...</main>

  <!-- FOOTER COMPARTILHADO -->
  <footer>...</footer>

  <script src="../scripts/main.js"></script>
</body>
</html>
```

### Fase 6: Publicação (Vercel + GitHub)

Leia `references/deploy-guide.md` para instruções detalhadas de publicação.

Resumo:
1. Criar repositório no GitHub (via MCP ou manualmente)
2. Push do código
3. Conectar com Vercel (via MCP ou manualmente)
4. Site fica live com URL automática
5. Domínio customizado pode ser adicionado no painel do Vercel

## Regras de Qualidade

1. **HTML semântico** — use `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`
2. **Zero frameworks** — HTML/CSS/JS puro, sem dependências externas
3. **Performance** — imagens otimizadas, lazy loading, CSS minificado
4. **Acessibilidade básica** — alt text em imagens, contraste adequado, navegação por teclado
5. **Mobile first** — construa pensando no celular primeiro, depois expanda
6. **Animações suaves** — use `transform` e `opacity` (GPU-accelerated), nunca anime `width`/`height`/`top`/`left`
7. **Scroll stopper visível** — a animação principal deve ser impossível de ignorar
8. **CTA claro** — botão de ação visível no hero e repetido no final
9. **Carregamento rápido** — vídeos com `preload="auto"`, imagens com `loading="lazy"`
10. **Consistência visual** — todas as páginas devem parecer do mesmo site

## Modo de Replicação

Quando o usuário fornecer o HTML de um site existente para recriar:

1. **Analise a estrutura** — identifique layout, seções, hierarquia
2. **Extraia o design** — cores, fontes, espaçamentos, estilo dos componentes
3. **Recrie mantendo a identidade** — mesma "cara", código novo e limpo
4. **Adicione as melhorias** — scroll stopper, animações, responsividade
5. **Nunca copie código** — reescreva do zero usando a estrutura como referência
