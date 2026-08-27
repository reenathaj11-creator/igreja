export type StatusEscala = 'pendente' | 'confirmado' | 'recusado';
export type Ministerio = 'Louvor' | 'Mídia' | 'Tecnologia' | 'Recepção' | 'Diaconato' | 'Infantil';

export type EscalaMembro = {
  id: string;
  membroId: string;
  membroNome: string;
  funcao: string;
  status: StatusEscala;
};

export type Escala = {
  id: string;
  eventoNome: string;
  data: string;
  ministerio: Ministerio;
  membros: EscalaMembro[];
};

// Simulated current user names based on our AuthContext simulation
export const MOCK_USER_JOAO = 'João da Silva';
export const MOCK_USER_PR_MARCOS = 'Pastor Marcos';
export const MOCK_USER_ADMIN = 'Administrador';

export const mockEscalas: Escala[] = [
  {
    id: '1',
    eventoNome: 'Culto de Celebração',
    data: '2026-08-16T18:00:00Z',
    ministerio: 'Louvor',
    membros: [
      { id: 'em1', membroId: 'u1', membroNome: MOCK_USER_JOAO, funcao: 'Violão', status: 'pendente' },
      { id: 'em2', membroId: 'u2', membroNome: 'Maria Santos', funcao: 'Vocal', status: 'confirmado' }
    ]
  },
  {
    id: '2',
    eventoNome: 'Culto de Celebração',
    data: '2026-08-16T18:00:00Z',
    ministerio: 'Recepção',
    membros: [
      { id: 'em3', membroId: 'u3', membroNome: 'Carlos Mendes', funcao: 'Porta Principal', status: 'pendente' },
      { id: 'em4', membroId: 'u4', membroNome: 'Ana Oliveira', funcao: 'Porta Estacionamento', status: 'confirmado' }
    ]
  },
  {
    id: '3',
    eventoNome: 'EBD - Escola Bíblica',
    data: '2026-08-16T09:00:00Z',
    ministerio: 'Infantil',
    membros: [
      { id: 'em5', membroId: 'u1', membroNome: MOCK_USER_JOAO, funcao: 'Professor Sala 2', status: 'confirmado' },
      { id: 'em6', membroId: 'u5', membroNome: 'Fernanda Lima', funcao: 'Ajudante', status: 'pendente' }
    ]
  },
  {
    id: '4',
    eventoNome: 'Vigília Jovem',
    data: '2026-08-21T22:00:00Z',
    ministerio: 'Mídia',
    membros: [
      { id: 'em7', membroId: 'u6', membroNome: MOCK_USER_PR_MARCOS, funcao: 'Supervisão Geral', status: 'pendente' },
      { id: 'em8', membroId: 'u7', membroNome: 'Lucas Souza', funcao: 'Projeção', status: 'confirmado' }
    ]
  }
];
