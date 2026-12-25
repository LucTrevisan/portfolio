# XR LAB — Experiências Imersivas

Catálogo de aplicações de Realidade Virtual, Realidade Aumentada, WebXR, Babylon.js,
Digital Twins e IoT. HTML, CSS e JavaScript (módulos ES) puros: sem framework, sem
build e sem dependências em produção.

## Rodar localmente

```bash
npm run dev     # http://localhost:5190  (outra porta: PORT=8080 npm run dev)
npm test        # testes da lógica do catálogo (node:test)
```

Qualquer servidor estático serve. Abrir o `index.html` direto do disco (`file://`) não
funciona, porque os navegadores bloqueiam módulos ES nesse modo.

## Adicionar uma experiência

Edite **apenas** [src/data/projects.js](src/data/projects.js) e acrescente um objeto em `projects`:

```js
{
  id: 'minha-app',                       // único, usado na URL (?p=minha-app)
  title: 'Minha App',
  description: 'O que a aplicação realmente faz.',
  image: 'assets/projects/minha-app.webp',        // 16:9 · ou null (placeholder)
  imageSmall: 'assets/projects/minha-app-480.webp', // opcional (srcset)
  url: 'https://exemplo.github.io/minha-app/',
  categories: ['vr', 'ar', 'webxr', 'iot', 'digital-twin', 'web'],
  technologies: ['Babylon.js', 'WebXR'],
  // opcionais: subtitle, tags (busca), features, compatibility, featured
}
```

As linhas do catálogo, os chips de filtro, as contagens, a busca, os badges e os dados
estruturados são gerados a partir desse arquivo. Uma categoria nova (ex.: `'robotica'`)
cria a própria linha automaticamente; para dar um nome bonito a ela, inclua-a em
`categories` no mesmo arquivo.

Imagens: 960×540 em WebP (+ uma versão de 480 px). Se a imagem faltar ou falhar, o card
mostra um placeholder e nada quebra. URLs inválidas desativam o botão e exibem um aviso.

## Estrutura

```
index.html               SEO, Open Graph, manifest, preload do Hero
manifest.webmanifest     PWA (Adicionar à tela inicial)
assets/                  projects/ (capas) · hero/ · icons/ · og-image.jpg
src/
  data/projects.js       ← dados (único lugar com URLs e metadados)
  lib/                   catalog.js (busca/filtros/linhas) · dom.js · icons.js
  components/            Header, Search, Hero, Catalog, Filters, ProjectRow,
                         ProjectCard, ProjectModal, Technologies, Footer
  styles/                tokens.css (design system) · base · layout · components
  App.js · main.js
tests/                   catalog.test.mjs
```

## Comportamento

- A URL guarda o estado: `?q=` (busca), `?f=` (filtro) e `?p=` (experiência aberta).
  Os links podem ser compartilhados, e o botão Voltar fecha o modal.
- "Abrir experiência" abre a aplicação original em nova aba. Não há iframe: WebXR, câmera e
  sensores funcionam melhor na página original.
- Não há service worker de propósito: o cache offline poderia interferir nas apps XR externas.

## Publicar (GitHub Pages)

Repositório: `LucTrevisan/portfolio`. Em *Settings → Pages*, selecione *Deploy from a
branch* → `main` / `(root)`. Endereço: https://luctrevisan.github.io/portfolio/

Se o endereço mudar, atualize em [index.html](index.html) `canonical`, `og:url`, `og:image` e
o JSON-LD.
