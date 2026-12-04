/**
 * Dados da Anay usados na página.
 * Tudo entre colchetes é PLACEHOLDER: preencher com o dado confirmado pela Anay antes de publicar.
 * Lista de pendências: seção 8 do documento de contexto.
 */

export const site = {
  // TODO: confirmar caixa com Marcelo. Mantido igual ao logo: "Anay Soluções Industriais".
  nome: 'Anay Soluções Industriais',
  marcaCurta: 'Anay',
  assinatura: 'Anay Soluções. Produtividade que se prova na linha.',
  razaoSocial: 'Anay Fitas Comercial e Distribuidora Ltda.', // razão social (comentário da Rosana, 03/12)
  cnpj: '90.300.534/0001-26',
  fundacao: '1987', // a confirmar: 1985 (Receita) ou 1987 (marca)
  atualizadoEm: '03/12/2026',

  contato: {
    whatsapp: '(54) 9171-2703',
    whatsappLink: 'https://wa.me/555491712703',
    telefone: '(54) 3026.4055',
    email: 'anay@anay-fitas.com.br',
    horario: 'Atendimento: 07h40 às 12h e 13h às 17h30 (sexta-feira até 17h20)',
  },

  urls: {
    // Catálogo em PDF: TODO pedir o arquivo atual ao Vini. Vazio = o link "Baixar catálogo" não aparece.
    catalogoPdf: '',
    // TODO: trocar pela URL oficial da loja no Mercado Livre (hoje leva à busca "anay fitas" no Mercado Livre).
    mercadoLivre: 'https://lista.mercadolivre.com.br/anay-fitas',
    ofertas: 'https://blackfriday.anay.ind.br/', // landing do Mês de ofertas
    privacidade: 'https://anay.ind.br/politica-de-privacidade/',
  },

  /** Mensagens prontas do WhatsApp comercial */
  msg: {
    visita: 'Olá! Quero agendar uma visita técnica da Anay.',
    catalogo: 'Olá! Quero receber o catálogo completo da Anay.',
    linha: (nome: string) => `Olá! Quero conhecer as soluções de ${nome} da Anay.`,
    busca: (termo: string) => `Olá! Estou procurando: ${termo}`,
    cotacao: 'Olá! Quero pedir uma cotação.',
    disponibilidade: 'Olá! Quero consultar a disponibilidade de estoque.',
    regiao: 'Olá! Quero falar com a Anay na minha região.',
    item: (item: string) => `Olá! Quero uma cotação de: ${item}.`,
  },

  /** Destino do formulário. Vazio = modo demonstração (mostra a confirmação sem enviar). */
  formEndpoint: '',

  /** Oferta da vez. Sem data de fim, o card usa o título genérico. */
  oferta: { titulo: 'Oferta da vez', fim: null as string | null },

  /** Só perfis ativos e confirmados pela Anay. Vazio = bloco "Siga a Anay" não aparece. */
  redes: [] as { nome: string; url: string }[],

  premio: 'Prêmio Destaque 3M: Master do Canal Industrial em 2024 e 2025', // redação oficial a confirmar com o Vini

  unidades: [
    {
      id: 'matriz',
      nome: 'Matriz',
      rua: 'Rodovia BR-116, km 147, nº 16537',
      bairro: 'De Lazzer',
      cidade: 'Caxias do Sul',
      uf: 'RS',
      cep: '',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Rodovia+BR-116+km+147+16537+De+Lazzer+Caxias+do+Sul+RS',
    },
    {
      id: 'expedicao',
      nome: 'Recebimento e expedição',
      rua: 'Rua Presidente João Goulart, 300',
      bairro: 'De Lazzer',
      cidade: 'Caxias do Sul',
      uf: 'RS',
      cep: '95055-000',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Presidente+Joao+Goulart+De+Lazzer+Caxias+do+Sul+RS',
    },
  ],

  // Estados com atendimento ativo (reunião de 02/12/2026). Listados por nome para Google e IAs.
  estados: ['RS', 'SC', 'PR', 'SP', 'RJ', 'ES', 'MG', 'MT', 'CE', 'AM'],
  estadosNomes: ['Rio Grande do Sul', 'Santa Catarina', 'Paraná', 'São Paulo', 'Rio de Janeiro', 'Espírito Santo', 'Minas Gerais', 'Mato Grosso', 'Ceará', 'Amazonas'],

  // Selo oficial "Distribuidor MASTER do canal industrial" (arte enviada em 03/12). Nunca usar "maior distribuidor 3M".
  selo3m: 'Distribuidor master 3M',
};

/** Link do WhatsApp comercial com mensagem pronta */
export const wa = (texto?: string) =>
  texto ? `${site.contato.whatsappLink}?text=${encodeURIComponent(texto)}` : site.contato.whatsappLink;
