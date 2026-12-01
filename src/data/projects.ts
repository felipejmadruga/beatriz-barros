import type { Project } from '../types/project';

export const CONTACT_EMAIL = 'ctbeatrizbarros@gmail.com';

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'Apetite - revista gastronômica',
    kind: 'Assessoria de imprensa',
    year: '2024',
    label: 'REDAÇÃO | EDITORIAL | LAYOUT',
    title: 'Uma nova perspectiva para a cultura.',
    details:
      'Um exemplo de projeto de comunicação para uma publicação independente. Uma narrativa que aproxima cultura, pessoas e novas perspectivas, traduzida em pautas com relevância editorial.',
    deliverables: [
      'Planejamento de comunicação',
      'Press release e sugestões de pauta',
      'Relacionamento com a imprensa',
    ],
    artwork: 'editorial',
    externalUrl: 'https://online.fliphtml5.com/hxbnj/zqus/#p=1',
  },
  {
    id: 2,
    name: 'Uninassau João Pessoa',
    kind: 'Copywriting',
    year: '2024',
    label: 'ASSESSORIA DE IMPRENSA',
    title: 'Palavras que aproximam uma marca das pessoas.',
    details:
      'Um exemplo de campanha de posicionamento para uma marca que coloca as pessoas no centro. Do conceito criativo aos pequenos textos, uma linguagem simples, próxima e cheia de intenção.',
    deliverables: [
      'Conceito criativo de campanha',
      'Manifesto e tom de voz',
      'Textos para redes sociais',
    ],
    artwork: 'humana',
  },
  {
    id: 3,
    name: 'Casa Aberta — lançamento',
    kind: 'Assessoria de imprensa',
    year: '2023',
    label: 'COPYWRITING',
    title: 'Histórias que merecem ser notícia.',
    details:
      'Um exemplo de estratégia de lançamento para um espaço de encontros e criação. Uma comunicação pensada para despertar interesse, construir relações e apresentar um novo lugar à cidade.',
    deliverables: [
      'Estratégia de lançamento',
      'Press kit e materiais de imprensa',
      'Mapeamento de veículos e pautas',
    ],
    artwork: 'casa',
  },
  {
    id: 4,
    name: 'Essência — conteúdo & narrativa',
    kind: 'Copywriting',
    year: '2023',
    label: 'BRANDING & CONTEÚDO',
    title: 'Menos ruído. Mais sentido.',
    details:
      'Um exemplo de universo verbal para uma marca de bem-estar. Uma narrativa acolhedora e consistente que transforma a essência da marca em conteúdo que faz parte da vida real.',
    deliverables: [
      'Narrativa e manifesto de marca',
      'Conteúdo para site',
      'Linha editorial e textos para redes',
    ],
    artwork: 'essencia',
  },
];

