# Anay Soluções Industriais · Home (v1)

Home estática em Astro + CSS puro. Copy aprovada (Tom A, fórum 5) com diagramação nova.

## Deploy no Render (site estático)

- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- O arquivo `render.yaml` traz a mesma configuração.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
node scripts-standalone.mjs   # gera entrega/anay-home.html (arquivo único para revisão)
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Contatos, URLs, endereços, prêmio, oferta, redes, destino do formulário | `src/data/site.ts` |
| Produtos da vitrine (marcação, planilha Black Friday, sem preço) | `src/data/produtos.ts` |
| Perguntas do FAQ (também geram o JSON-LD) | `src/data/faq.ts` |
| Cores, tipografia, botões, selos, fita | `src/styles/global.css` |
| Fotos (placeholders) | `src/components/Foto.astro` |
| Logos (placeholders) | `src/components/Marca.astro` |
| Fotos de produto (placeholders) | `src/components/ProdutoArte.astro` |
| Interações (busca, filtros, formulário, animações) | `src/scripts/home.ts` |

## Ordem das dobras

Cabeçalho · Hero · Provas · Linhas de produto · Produtos em destaque · Método (Prova 1) · Na sua linha (Prova 2) · Custo por peça (Prova 3) · Abastecimento (Prova 4) · Onde atendemos (Prova 5) · Setores e Compra rápida · Quem somos · FAQ · Chamada final · Rodapé · Barra fixa no celular

## Placeholders a preencher antes de publicar

- Fotos: hero, Método, Abastecimento (cada placeholder traz o briefing da foto). Foto com pessoa precisa de termo de uso de imagem.
- Logos oficiais: Anay, "3M Distribuidor Autorizado", selo Master. Tamanho relativo do logo 3M a confirmar com o Vini.
- Fotos de produto da vitrine e a lista definitiva de produtos.
- Contatos: WhatsApp, telefone, e-mail, horário, CNPJ, razão social, redes ativas.
- URLs: busca, catálogo, catálogo em PDF, página de produto, Mercado Livre, ofertas, política de privacidade.
- Número do endereço de Recebimento e expedição (185 ou 300).
- E-mail de destino do formulário (`site.contato.email`). Sem serviço de envio no servidor, o formulário abre o aplicativo de e-mail com o pedido preenchido; `site.formEndpoint` pode ser usado para uma integração adicional, como um CRM.
- Texto LGPD do consentimento (jurídico da Anay).
- Dado "21 dias úteis" (reservado até a Anay liberar).
- Redação oficial do prêmio (2024 e 2025) e data de fundação (1985 ou 1987).
- `alternateName` "Anay Fitas" no JSON-LD (decisão do Marcel).
- Domínio definitivo em `astro.config.mjs`.

## Créditos

Mapa do Brasil: [@svg-maps/brazil](https://github.com/VictorCazanave/svg-maps), licença CC BY 4.0. A licença pede crédito visível; definir onde (ex.: página de créditos ou rodapé) antes de publicar, ou trocar por um mapa próprio.

## Fase 1 (reunião de 02/12/2026): TODO pendentes para revisão humana

- `TODO: confirmar caixa com Marcelo` (nome no topo; mantido "Anay Soluções Industriais", igual ao logo). `src/data/site.ts`
- `TODO: logo ajustado pendente` (versão com os ajustes da Rô). `src/components/Marca.astro`
- `TODO: ícone oficial da 3M em SVG` (provisório recortado do logo Anay | 3M). `src/components/Marca.astro`
- `TODO: validar "distribuidor master" com o CEO`. `src/data/site.ts`
- `TODO: lista final de produtos estratégicos com Marcelo` (vitrine segue como placeholder ilustrativo). `src/data/produtos.ts`
- Card Abrasivos ainda diz "discos, folhas e correias" (copy aprovada). Confirmar se "folhas" sai junto com a lixa em folha.

## Ajustes do card ClickUp 17tnjrb6py0 (03/12/2026)

- Hero: título "Produtividade que se prova na linha." e subtítulo "Para o dia a dia, soluções à pronta entrega. Para processos que pedem mais, medimos o custo por peça na sua linha." Sobrelinha mantida.
- Hero: saiu o selo "Distribuidor master" para não repetir "Distribuidor" logo abaixo da sobrelinha (pedido do Osvaldo, vista no celular).
- Logo oficial 2026 no menu, em Quem somos e no rodapé (negativo em fundo escuro, positivo em fundo claro).
- Selo oficial do Prêmio Destaque 3M ("Distribuidor MASTER do canal industrial") em Quem somos, chamada final e rodapé.
- "Produto" trocado por "solução" (ou "item") em busca, menu, Linhas, vitrine, Método, Quem somos, FAQ 04 e FAQ 07, e no rodapé.
- Vitrine com as fotos reais da landing de ofertas.
- Contatos e dados legais no rodapé: razão social, CNPJ, e-mail, telefone, WhatsApp e horário.

### Pendências

- Número do endereço de Recebimento e expedição ([185 ou 300]).
- OK do Osvaldo na nova frase do hero, registrado no ClickUp antes de publicar (definição de pronto do card).
- URLs de busca, catálogo, catálogo em PDF, página do item, Mercado Livre e ofertas seguem como `#`.

## Ajustes da Rosana (Slack, 03/12/2026) · versão 3

- Cards das linhas de solução e coluna "Soluções" do rodapé com link: os cards abrem o WhatsApp comercial com a linha escolhida; o rodapé leva à dobra de linhas (antes iam para o topo).
- Card Abrasivos com a imagem do disco 3M Cubitron 3.
- "Agendar visita técnica" (menu, hero, Método, rodapé, menu e barra do celular) abre o WhatsApp comercial com mensagem pronta.
- Formulário: o pedido é montado com os campos preenchidos e aberto no aplicativo de e-mail para envio a `site.contato.email`. `site.formEndpoint` continua disponível para uma integração adicional, como um CRM.
- Busca do topo: o termo digitado vai para o WhatsApp comercial (não há catálogo on-line ainda).
- "Baixar catálogo": escondido até existir o PDF atual (pedir ao Vini). Basta preencher `site.urls.catalogoPdf`.
- Endereço de Recebimento e expedição: número 300. "(RS)" retirado depois de Caxias do Sul nos textos visíveis.
- Rodapé: sem a frase em negrito abaixo do logo; sem o link de preferências de cookies (a home não usa cookies de medição).
- Prova 2 com a foto da operadora; Quem somos com a foto do operador com o Cubitron 3 e a assinatura sobre a foto.
- Links externos: ofertas (landing do Mês de ofertas), Mercado Livre e Política de privacidade.

### Pendências da versão 3

- URL oficial da loja no Mercado Livre (hoje: busca "anay fitas" no Mercado Livre) em `src/data/site.ts`.
- PDF do catálogo atual (Vini).
- "Tira o site do rodapé": a confirmar o que sai.

## Ajustes da Rosana (Slack, 04/12/2026) · versão 4

- Quem somos: foto do operador com o Cubitron 3 em tela cheia no fundo da dobra, texto sobre a parte escura.
- Endereços e texto de SEO do rodapé com "Caxias do Sul/RS".
- Rodapé: "Site desenvolvido por AN1 Martech" com link para aceleradoran1.com.br; sem "Atualizado em".

## Versão 5 (04/12/2026)

- Os botões de ação levam ao WhatsApp comercial com mensagem pronta: agendar visita, pedir cotação, consultar disponibilidade, falar na minha região, cada item da vitrine, cada linha de solução e a busca. O formulário abre o aplicativo de e-mail com o pedido endereçado a `site.contato.email`.
