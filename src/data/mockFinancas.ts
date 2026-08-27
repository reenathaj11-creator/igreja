export type Campanha = {
  id: string;
  titulo: string;
  descricao: string;
  isPadrao?: boolean; // Para identificar 'Dízimos' e 'Ofertas' que não podem ser apagadas
};

export type Transacao = {
  id: string;
  membroId: string;
  membroNome: string;
  campanhaId?: string;
  campanhaTitulo: string; // Será usado como Descrição para Despesas
  valor: number;
  data: string;
  formaPagamento: string;
  status: 'Confirmado' | 'Pendente' | 'Cancelado';
  tipo: 'Receita' | 'Despesa';
};

// Mantendo alias para compatibilidade com outros arquivos
export type Doacao = Transacao;

// Simulated current user names based on our AuthContext simulation
export const MOCK_USER_JOAO = 'João da Silva';
export const MOCK_USER_PR_MARCOS = 'Pastor Marcos';
export const MOCK_USER_ADMIN = 'Administrador';

export const mockCampanhas: Campanha[] = [
  {
    id: 'dizimo',
    titulo: 'Dízimos',
    descricao: 'Entrega fiel da décima parte ao Senhor.',
    isPadrao: true,
  },
  {
    id: 'oferta',
    titulo: 'Ofertas Livres',
    descricao: 'Ofertas de gratidão para a manutenção da casa de Deus.',
    isPadrao: true,
  },
  {
    id: 'c1',
    titulo: 'Reforma do Teto do Templo',
    descricao: 'Campanha para arrecadar fundos para a troca das telhas e gesso do salão principal.',
  },
  {
    id: 'c2',
    titulo: 'Missões África 2026',
    descricao: 'Apoio aos missionários que estão sendo enviados para Moçambique.',
  }
];

export const mockHistorico: Transacao[] = [
  {
    id: 'do1',
    membroId: 'u1',
    membroNome: MOCK_USER_JOAO,
    campanhaId: 'dizimo',
    campanhaTitulo: 'Dízimos',
    valor: 350.00,
    data: '2026-07-05T10:00:00Z',
    formaPagamento: 'PIX',
    status: 'Confirmado',
    tipo: 'Receita',
  },
  {
    id: 'do2',
    membroId: 'u1',
    membroNome: MOCK_USER_JOAO,
    campanhaId: 'c1',
    campanhaTitulo: 'Reforma do Teto do Templo',
    valor: 50.00,
    data: '2026-07-12T19:30:00Z',
    formaPagamento: 'PIX',
    status: 'Confirmado',
    tipo: 'Receita',
  },
  {
    id: 'do3',
    membroId: 'u6',
    membroNome: MOCK_USER_PR_MARCOS,
    campanhaId: 'oferta',
    campanhaTitulo: 'Ofertas Livres',
    valor: 100.00,
    data: '2026-08-02T10:00:00Z',
    formaPagamento: 'PIX',
    status: 'Confirmado',
    tipo: 'Receita',
  },
  {
    id: 'do4',
    membroId: 'u_admin',
    membroNome: MOCK_USER_ADMIN,
    campanhaTitulo: 'Pagamento de Energia',
    valor: 480.00,
    data: '2026-08-05T14:20:00Z',
    formaPagamento: 'Boleto',
    status: 'Confirmado',
    tipo: 'Despesa',
  }
];
