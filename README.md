# Anay Soluções Industriais · Home (v1)

Home estática em Astro + CSS puro. Copy aprovada (Tom A, fórum 5) com diagramação nova.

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
- Destino do formulário (`formEndpoint`). Vazio = modo demonstração: mostra a confirmação sem enviar.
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
