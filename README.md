# Monitora Solar

Site institucional em Angular 22, com componentes standalone, SCSS e todas as páginas prerenderizadas em HTML estático. Não usa backend, banco de dados nem servidor Node em produção.

## Comandos

Requer Node 22.22.3 ou superior (com nvm: `nvm install && nvm use`).

| Comando | O que faz |
| --- | --- |
| `npm install` | Instala as dependências |
| `npm start` | Desenvolvimento em http://localhost:4200 |
| `npm test` | Testes unitários |
| `npm run build` | Gera a produção e avisa sobre dados pendentes |
| `npm run build:publicar` | Igual, mas falha se WhatsApp ou domínio não estiverem preenchidos |
| `npm run preview` | Serve o build em http://localhost:4300, com 404 real |

O build também falha se houver link interno ou âncora quebrada.

## Onde editar

Quase tudo fica em `src/app/config/site.config.ts`:

| Dado | Campo |
| --- | --- |
| WhatsApp | `whatsapp`: só dígitos, 55 + DDD + número |
| Domínio | `dominio`: com `https://`, sem barra no fim |
| Área de atendimento | `cidades`, `estado`, `uf` |
| Marcas | `marcas`: `habilitada: true` mostra a marca; `paginaPropria: true` publica também `/suporte-<slug>` |
| E-mail e redes sociais | `email`, `redesSociais`: vazios não aparecem |
| Acompanhamento recorrente | `recursos.acompanhamentoRecorrente` |
| Fotos | `imagens` |

Se mudar as cidades, revise também o texto de `public/og.png`, que é uma imagem fixa, e a URL `/monitoramento-solar-cuiaba`.

Textos das páginas: `src/app/dados/`. Cores, espaçamento, sombra e duração das transições: tokens no início de `src/styles.scss`.

### Fotos

Salve os arquivos em `public/imagens` (WebP, até cerca de 200 KB) e troque `null` por:

```ts
destaque: {
  src: '/imagens/destaque.webp',
  alt: 'Painéis solares no telhado de uma casa ao pôr do sol',
  largura: 1600,
  altura: 900,
},
```

`destaque` é a foto de fundo do topo da página inicial. Prefira uma imagem com o assunto à direita, porque o texto fica à esquerda.

Sem foto, o topo fica em azul-marinho e as páginas internas ficam apenas com texto.

## Estrutura

```
public/               ícones, fonte, imagem de compartilhamento e fotos
scripts/pos-build.mjs 404.html, checagem de links, sitemap.xml e robots.txt
scripts/preview.mjs   servidor local que imita a hospedagem
src/app/config/       dados do negócio
src/app/dados/        textos e FAQ, tipados
src/app/nucleo/       tipos, WhatsApp e SEO
src/app/componentes/  cabeçalho, hero, cards, FAQ, CTAs, rodapé
src/app/paginas/      início, lista de serviços, serviço (modelo único), marcas e 404
```

## Publicação

Publique o conteúdo de `dist/monitora-solar/browser`.

- **Netlify** e **Vercel**: a configuração já está em `netlify.toml` e `vercel.json`. Se o repositório tiver outros projetos, defina `MonitoraSolar` como diretório raiz.
- **Cloudflare Workers**: a configuração está em `wrangler.jsonc`. Comando de build `npm run build:publicar` (ou `npm run build`, enquanto o domínio não estiver definido) e comando de deploy `npx wrangler deploy`.
- **Nginx**:

```nginx
root /var/www/monitora-solar;
error_page 404 /404.html;
location / {
  try_files $uri $uri.html $uri/index.html =404;
}
```

Cada rota é um arquivo, como `visita-tecnica.html`, e a hospedagem deve servi-lo em `/visita-tecnica`. **Não configure o fallback de SPA** (`/* → /index.html` com status 200): ele faria endereços inexistentes responderem como página válida. O `404.html` já cuida desses casos.

Depois de publicar, envie `https://seu-dominio/sitemap.xml` no Google Search Console.
