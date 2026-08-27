export type TipoEventoAgenda = 
  | 'Cultos'
  | 'Vigílias'
  | 'Escola bíblica'
  | 'Reuniões de ministérios'
  | 'Conferências'
  | 'Inscrição em eventos';

export type EventoAgenda = {
  id: string;
  tipo: TipoEventoAgenda;
  titulo: string;
  data: string;
  hora: string;
  local: string;
  descricao: string;
  linkInscricao?: string;
};

export const mockAgenda: EventoAgenda[] = [
  {
    id: '1',
    tipo: 'Cultos',
    titulo: 'Culto de Celebração',
    data: '2026-08-16',
    hora: '18:00',
    local: 'Templo Principal',
    descricao: 'Nosso culto principal de domingo. Venha celebrar ao Senhor conosco!'
  },
  {
    id: '2',
    tipo: 'Escola bíblica',
    titulo: 'EBD - Classe de Adultos',
    data: '2026-08-16',
    hora: '09:00',
    local: 'Sala 3',
    descricao: 'Estudo sobre as cartas paulinas.'
  },
  {
    id: '3',
    tipo: 'Vigílias',
    titulo: 'Vigília Jovem',
    data: '2026-08-21',
    hora: '22:00',
    local: 'Templo Menor',
    descricao: 'Uma noite inteira de busca, louvor e adoração com a juventude.'
  },
  {
    id: '4',
    tipo: 'Conferências',
    titulo: 'Conferência de Missões 2026',
    data: '2026-09-10',
    hora: '19:30',
    local: 'Templo Principal',
    descricao: 'Três dias intensos focados no chamado missionário da igreja.',
    linkInscricao: 'https://exemplo.com/inscricao-missoes'
  }
];
