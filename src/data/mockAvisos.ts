export type Aviso = {
  id: string;
  tipo: 'Aviso' | 'Evento' | 'Campanha' | 'Importante';
  titulo: string;
  data: string;
  descricao: string;
};

export const mockAvisos: Aviso[] = [
  {
    id: '1',
    tipo: 'Importante',
    titulo: 'Santa Ceia neste Domingo',
    data: '02 Ago 2026',
    descricao: 'Lembramos a todos os membros que neste domingo teremos o nosso culto de Santa Ceia às 18h. Preparem seus corações.',
  },
  {
    id: '2',
    tipo: 'Evento',
    titulo: 'Encontro de Jovens',
    data: '08 Ago 2026',
    descricao: 'O ministério de jovens realizará um acampamento no próximo final de semana. Inscrições abertas na secretaria.',
  },
  {
    id: '3',
    tipo: 'Aviso',
    titulo: 'Reunião de Liderança',
    data: '05 Ago 2026',
    descricao: 'Convocamos todos os líderes de ministério para a reunião de alinhamento trimestral nesta quarta-feira, 20h.',
  }
];
