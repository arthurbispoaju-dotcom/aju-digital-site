import nr1 from '../assets/antes-depois/nr1-riscos-psicossociais.webp'
import nr35 from '../assets/antes-depois/nr35-trabalho-em-altura.webp'
import nr33 from '../assets/antes-depois/nr33-espaco-confinado.webp'
import xabcde from '../assets/antes-depois/primeiros-socorros-xabcde.webp'
import relatorio from '../assets/antes-depois/relatorio-tecnico.webp'
import nr35Capa from '../assets/antes-depois/nr35-capa.webp'
import nr35Conteudo from '../assets/antes-depois/nr35-conteudo.webp'
import nr11 from '../assets/antes-depois/nr11-movimentacao-de-cargas.webp'

/**
 * ANTES E DEPOIS
 * --------------
 * Amostras de redesign de slides de treinamento. Para adicionar uma nova:
 *  1. Salve a imagem em src/assets/antes-depois/ (formato .webp, até 1600 px de largura).
 *  2. Importe a imagem no topo deste arquivo.
 *  3. Copie um objeto da lista e ajuste os campos.
 *
 *  COMPARISONS : imagens que já mostram o ANTES e o DEPOIS juntos (formato retrato 1080 × 1350).
 *  SLIDES      : slides redesenhados avulsos (formato 16:9).
 */
export const COMPARISONS = [
  {
    id: 'nr35',
    image: nr35,
    tag: 'NR-35',
    title: 'Trabalho em altura',
    company: 'Prover · Engenharia e Segurança do Trabalho',
    summary: 'Lista de tópicos virou um checklist de liberação: se um item não estiver ok, a atividade não começa.',
  },
  {
    id: 'nr33',
    image: nr33,
    tag: 'NR-33',
    title: 'Espaço confinado no agro',
    company: 'SST Gestão Ocupacional',
    summary: 'Os mesmos 8 tópicos organizados em 5 passos obrigatórios, com os papéis de cada pessoa na entrada.',
  },
  {
    id: 'nr1',
    image: nr1,
    tag: 'NR-1',
    title: 'Riscos psicossociais',
    company: 'Qualité MT · Medicina e Segurança do Trabalho',
    summary: 'Fatores de risco em cartões, sinais de alerta em destaque e os 4 passos do PGR em sequência.',
  },
  {
    id: 'xabcde',
    image: xabcde,
    tag: 'Primeiros socorros',
    title: 'Avaliação primária XABCDE',
    company: 'Chaos Control · Treinamento de decisão',
    summary: 'Cada letra do protocolo ganhou um bloco próprio, fácil de memorizar e de explicar em sala.',
  },
  {
    id: 'relatorio',
    image: relatorio,
    tag: 'Qualidade',
    title: 'Relatório técnico',
    company: 'WIEM Group · Treinamentos',
    summary: 'Os 6 elementos de um bom relatório numerados, lado a lado com os erros do relatório comum.',
  },
]

export const SLIDES = [
  {
    id: 'nr35-capa',
    image: nr35Capa,
    alt: 'Capa de treinamento de NR-35 redesenhada com a identidade da Luz Treinamentos',
    caption: 'NR-35 · Capa · Luz Treinamentos',
  },
  {
    id: 'nr35-conteudo',
    image: nr35Conteudo,
    alt: 'Slide de NR-35 com os 3 requisitos e o diagrama da zona livre de queda',
    caption: 'NR-35 · Zona livre de queda · Luz Treinamentos',
  },
  {
    id: 'nr11',
    image: nr11,
    alt: 'Slide de NR-11 com os 4 pilares da movimentação segura de cargas',
    caption: 'NR-11 · Movimentação de cargas · CN Segurança do Trabalho',
  },
]
