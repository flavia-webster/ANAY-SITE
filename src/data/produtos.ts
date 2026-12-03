/**
 * TODO: lista final de produtos estratégicos com Marcelo. Os itens abaixo são placeholder ilustrativo.
 * "Lixa em folha" saiu (não é linha da Anay, reunião de 02/12/2026).
 *
 * Produtos de MARCAÇÃO para a vitrine (planilha da Black Friday).
 * Usamos só código, descrição e unidade. Preço, custo e quantidade ficam fora do site.
 * Atributos tirados apenas da descrição da planilha. Variações do mesmo produto viram um card.
 */

export type Tipo = 'disco' | 'lixa' | 'fita' | 'pelicula';

export interface Produto {
  id: string;
  tipo: Tipo;
  categoria: string; // rótulo do filtro
  nome: string;
  atributos: string[]; // até 3, os mais importantes primeiro
  variacoes?: string; // ex.: "Grãos 36 e 80"
  codigos: string[];
  unidade: string;
  cor?: string; // só quando está na descrição
  prontaEntrega: boolean; // marcação; refletir o estoque real antes de publicar
  foto: string; // foto real (mesma da landing de ofertas), em /img/produtos/
}

export const filtros = [
  { id: 'todos', rotulo: 'Todos' },
  { id: 'disco', rotulo: 'Discos' },
  { id: 'fita', rotulo: 'Fitas' },
  { id: 'pelicula', rotulo: 'Películas' },
] as const;

export const produtos: Produto[] = [
  {
    id: 'disco-982cx', foto: 'p-0d023', tipo: 'disco', categoria: 'Disco abrasivo', nome: 'Disco 982CX',
    atributos: ['Grão 36', 'Ø 178 mm', 'Furo 22,2 mm'], codigos: ['HB004700355'], unidade: 'disco', cor: 'roxo', prontaEntrega: true,
  },
  {
    id: 'disco-782c', foto: 'p-5c9e1', tipo: 'disco', categoria: 'Disco abrasivo', nome: 'Disco 782C',
    atributos: ['Grãos 36 e 80', 'Ø 115 e 178 mm', 'Furo 22,2 mm'], variacoes: '3 variações',
    codigos: ['HB004803225', 'HB004803308', 'HB004803167'], unidade: 'disco', prontaEntrega: true,
  },
  {
    id: 'fita-2090', foto: 'p-8831d', tipo: 'fita', categoria: 'Fita', nome: 'Fita 2090-EP',
    atributos: ['48 mm × 50 m', 'Azul'], codigos: ['HB002400115'], unidade: 'rolo', cor: 'azul', prontaEntrega: true,
  },
  {
    id: 'disco-trizact', foto: 'p-a0214', tipo: 'disco', categoria: 'Disco abrasivo', nome: 'Disco Trizact',
    atributos: ['Grão 5000', 'Ø 152 mm'], codigos: ['HC000657276'], unidade: 'disco', prontaEntrega: true,
  },
  {
    id: 'pelicula-gt3271', foto: 'p-36182', tipo: 'pelicula', categoria: 'Película refletiva', nome: 'Película refletiva GT 3271',
    atributos: ['1,22 × 20 m', 'Amarelo'], codigos: ['HB004267736'], unidade: 'm²', cor: 'amarelo', prontaEntrega: true,
  },
  {
    id: 'fita-469', foto: 'p-63473', tipo: 'fita', categoria: 'Fita de demarcação de solo', nome: 'Fita 469',
    atributos: ['50 mm × 30 m', 'Verde ou branca'], variacoes: '2 cores',
    codigos: ['HB004210355', 'HB004210330'], unidade: 'rolo', prontaEntrega: true,
  },
  {
    id: 'disco-775l', foto: 'p-bc279', tipo: 'disco', categoria: 'Disco abrasivo', nome: 'Disco 775L HK',
    atributos: ['Grão 80', 'Ø 127 mm', 'Sem furo'], codigos: ['HC000660346'], unidade: 'disco', prontaEntrega: true,
  },
  {
    id: 'fita-570', foto: 'p-a7242', tipo: 'fita', categoria: 'Fita de papel', nome: 'Fita de papel 570',
    atributos: ['48 mm × 50 m'], codigos: ['HB004817019'], unidade: 'rolo', prontaEntrega: true,
  },
  {
    id: 'disco-sa331', foto: 'p-23439', tipo: 'disco', categoria: 'Disco abrasivo', nome: 'Disco Hookit SA331',
    atributos: ['Grão 100', 'Ø 152 mm', 'Sem furo'], codigos: ['20594'], unidade: 'disco', prontaEntrega: true,
  },
  {
    id: 'fita-gpt020f', foto: 'p-e1179', tipo: 'fita', categoria: 'Fita', nome: 'Fita GPT-020F',
    atributos: ['19 mm × 50 m'], codigos: ['HB004667067'], unidade: 'rolo', prontaEntrega: true,
  },
];
