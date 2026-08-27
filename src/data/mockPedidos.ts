export type PedidoOracao = {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  description: string;
  type: 'publico' | 'privado';
  createdAt: string;
  replies: Reply[];
};

export type Reply = {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
};

export const mockPedidos: PedidoOracao[] = [
  {
    id: '1',
    authorId: 'user1',
    authorName: 'João da Silva',
    title: 'Oração pela saúde da minha mãe',
    description: 'Peço oração pela minha mãe que passará por uma cirurgia na próxima terça-feira.',
    type: 'publico',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'r1',
        authorName: 'Maria Santos',
        content: 'Estarei orando por ela, João! Vai dar tudo certo.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      }
    ]
  },
  {
    id: '2',
    authorId: 'user2',
    authorName: 'Ana Oliveira',
    title: 'Desemprego e portas abertas',
    description: 'Estou desempregada há 3 meses, peço oração para que Deus abra uma porta de emprego.',
    type: 'publico',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    replies: []
  },
  {
    id: '3',
    authorId: 'user3',
    authorName: 'Carlos Mendes',
    title: 'Dificuldades no casamento',
    description: 'Peço aos pastores e líderes oração pelo meu casamento. Estamos passando por uma crise difícil.',
    type: 'privado',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    replies: [
      {
        id: 'r2',
        authorName: 'Pastor Marcos',
        content: 'Carlos, estamos orando por vocês. Vamos marcar um horário para conversarmos?',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
      }
    ]
  },
];
