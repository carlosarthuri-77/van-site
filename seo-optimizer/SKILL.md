---
name: seo-optimizer
description: Realiza auditoria completa de SEO em sites e gera relatório detalhado com plano de ação. Use esta skill sempre que o usuário quiser otimizar SEO de um site, rodar auditoria de SEO, melhorar ranking no Google, analisar meta tags, verificar performance de páginas, gerar relatório de SEO, ou implementar correções de SEO. Também use quando mencionar "SEO", "rankear no Google", "otimizar site", "meta description", "structured data", "auditoria", "score do site", ou qualquer variação de otimização para mecanismos de busca.
---

# SEO Optimizer

Skill para realizar auditoria completa de SEO em qualquer site e gerar relatório detalhado com score, diagnóstico e plano de ação priorizado.

## Quando usar

- Auditar SEO de um site novo ou existente
- Identificar problemas que impedem ranking no Google
- Gerar relatório profissional de SEO para clientes
- Implementar correções de SEO no código do site
- Adicionar structured data, meta tags, Open Graph, etc.

## Entrada esperada

O usuário pode fornecer:
- **URL de um site publicado** (para auditoria externa)
- **Arquivos HTML locais** (para auditoria do código)
- **Keywords alvo** (para análise de relevância)
- **Nicho/negócio** (para sugestão de keywords)

Se informações estiverem faltando, pergunte:
1. Quer auditoria do site completo ou de uma página específica?
2. Tem keywords que quer ranquear?
3. Quer que eu implemente as correções ou só gere o relatório?

## Processo de Auditoria

### Fase 1: Coleta de Dados

Para cada página do site, analise:

#### 1.1 — Meta Tags
- `<title>` — existe? Comprimento adequado (50-60 chars)?
- `<meta description>` — existe? Comprimento (150-160 chars)?
- `<meta viewport>` — presente e correto?
- `<meta charset>` — UTF-8?
- `<link rel="canonical">` — presente?

#### 1.2 — Open Graph & Social
- `og:title`, `og:description`, `og:image`, `og:url`
- `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`

#### 1.3 — Structured Data (JSON-LD)
- Schema.org markup presente?
- Tipo correto para o negócio? (LocalBusiness, Organization, Product, etc.)
- Campos obrigatórios preenchidos?

#### 1.4 — Conteúdo
- Hierarquia de headings (H1 único, H2-H6 em ordem)
- Densidade de keywords
- Alt text nas imagens
- Links internos entre páginas
- Conteúdo duplicado entre páginas

#### 1.5 — Técnico
- HTML semântico
- Responsividade (viewport meta)
- Performance (imagens otimizadas, lazy loading)
- Sitemap.xml
- robots.txt
- URLs amigáveis
- HTTPS

### Fase 2: Scoring

Pontue cada categoria de 0 a 100:

| Categoria | Peso | Critérios |
|-----------|------|-----------|
| Meta Tags | 20% | title, description, canonical, viewport |
| Conteúdo | 25% | headings, keywords, alt text, qualidade |
| Técnico | 20% | semântica, performance, responsividade |
| Social/OG | 10% | Open Graph, Twitter Cards |
| Structured Data | 10% | JSON-LD, Schema.org |
| Links Internos | 15% | cross-linking, navegação, sitemap |

**Score Final = Média ponderada**

| Score | Grade | Status |
|-------|-------|--------|
| 90-100 | A | Excelente |
| 80-89 | B | Bom |
| 70-79 | C | Precisa melhorar |
| 60-69 | D | Problemas significativos |
| < 60 | F | Crítico |

### Fase 3: Relatório

Gere um relatório HTML completo com:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Relatório SEO — [Nome do Site]</title>
  <style>
    /* Estilo profissional do relatório */
    body { font-family: system-ui, sans-serif; max-width: 900px; margin: 0 auto; padding: 2rem; background: #0a0a0a; color: #e5e5e5; }
    .score-circle { /* Círculo grande com score */ }
    .grade { font-size: 4rem; font-weight: bold; }
    .grade-A { color: #22c55e; }
    .grade-B { color: #84cc16; }
    .grade-C { color: #eab308; }
    .grade-D { color: #f97316; }
    .grade-F { color: #ef4444; }
    .category { background: #1a1a1a; border-radius: 12px; padding: 1.5rem; margin: 1rem 0; }
    .issue { padding: 0.75rem; border-left: 3px solid; margin: 0.5rem 0; }
    .issue-critical { border-color: #ef4444; background: rgba(239,68,68,0.1); }
    .issue-warning { border-color: #eab308; background: rgba(234,179,8,0.1); }
    .issue-info { border-color: #3b82f6; background: rgba(59,130,246,0.1); }
    .issue-pass { border-color: #22c55e; background: rgba(34,197,94,0.1); }
    .action-plan { background: #1a1a2e; border-radius: 12px; padding: 1.5rem; }
    .priority-high { color: #ef4444; }
    .priority-medium { color: #eab308; }
    .priority-low { color: #3b82f6; }
  </style>
</head>
<body>
  <h1>Relatório SEO</h1>
  <div class="score-section">
    <!-- Score geral com gráfico -->
  </div>

  <h2>Resumo Executivo</h2>
  <!-- 3-5 frases sobre o estado geral -->

  <h2>Análise por Página</h2>
  <!-- Breakdown de cada página -->

  <h2>Problemas Encontrados</h2>
  <!-- Lista categorizada: crítico, aviso, informação -->

  <h2>O Que Está Bom</h2>
  <!-- Lista do que já está otimizado -->

  <h2>Keywords</h2>
  <!-- Análise de keywords por página -->

  <h2>Links Internos</h2>
  <!-- Mapa de links entre páginas -->

  <h2>Plano de Ação</h2>
  <!-- Checklist priorizado -->

  <h2>Implementação</h2>
  <!-- Código pronto para copiar/colar -->
</body>
</html>
```

### Fase 4: Plano de Ação

Organize as correções por prioridade:

#### Alto Impacto (fazer primeiro)
- Meta tags faltando ou incorretas
- H1 ausente ou duplicado
- Sem structured data
- Imagens sem alt text
- Sem canonical URL

#### Médio Impacto
- Open Graph incompleto
- Twitter Cards faltando
- Links internos insuficientes
- Sitemap ausente
- robots.txt ausente

#### Melhoria Contínua
- Otimização de keywords
- Melhoria de meta descriptions
- Expansão de conteúdo
- Performance de carregamento
- Acessibilidade

### Fase 5: Implementação (Opcional)

Se o usuário pedir, implemente as correções diretamente no código:

1. **Meta tags** — adicione/corrija em todas as páginas
2. **Structured Data** — crie JSON-LD apropriado para cada página
3. **Open Graph** — complete todas as tags OG
4. **Sitemap.xml** — gere automaticamente
5. **robots.txt** — crie com regras adequadas
6. **Alt text** — sugira textos descritivos para cada imagem
7. **Links internos** — adicione cross-links entre páginas relevantes

## Templates de Structured Data

### Organization
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "[Nome]",
  "url": "[URL]",
  "logo": "[URL do logo]",
  "description": "[Descrição]",
  "sameAs": ["[redes sociais]"]
}
```

### LocalBusiness
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "[Nome]",
  "url": "[URL]",
  "telephone": "[Telefone]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[Rua]",
    "addressLocality": "[Cidade]",
    "addressRegion": "[Estado]",
    "postalCode": "[CEP]",
    "addressCountry": "BR"
  }
}
```

### WebPage
```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "[Título]",
  "description": "[Descrição]",
  "url": "[URL]",
  "isPartOf": {
    "@type": "WebSite",
    "name": "[Nome do Site]",
    "url": "[URL raiz]"
  }
}
```

## Regras

1. **Relatório sempre em HTML** — visual, profissional, fácil de ler
2. **Score numérico obrigatório** — o cliente precisa de um número claro
3. **Plano de ação priorizado** — não jogue tudo de uma vez, organize por impacto
4. **Código pronto** — quando sugerir correção, entregue o código para copiar/colar
5. **Linguagem acessível** — o relatório é para o dono do negócio, não para um dev
6. **Evidências** — mostre o que está errado e por que está errado
7. **Comparação** — quando possível, mostre o antes/depois da correção
