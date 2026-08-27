export type AlunoEbd = {
  id: string;
  nome: string;
  dataMatricula: string;
  telefone: string;
  status: 'Ativo' | 'Inativo';
};

export type RecadoEbd = {
  id: string;
  titulo: string;
  mensagem: string;
  autor: string;
  data: string;
};

export type MaterialEbd = {
  id: string;
  titulo: string;
  descricao: string;
  tipo: 'PDF' | 'Vídeo' | 'Link';
  url: string;
  data: string;
};

export type PresencaEbd = {
  alunoId: string;
  presente: boolean;
};

export const mockAlunosEbd: AlunoEbd[] = [
  { id: 'a1', nome: 'João da Silva', dataMatricula: '2026-01-15', telefone: '(11) 99999-1111', status: 'Ativo' },
  { id: 'a2', nome: 'Maria Santos', dataMatricula: '2026-02-10', telefone: '(11) 98888-2222', status: 'Ativo' },
  { id: 'a3', nome: 'Carlos Mendes', dataMatricula: '2026-03-05', telefone: '(11) 97777-3333', status: 'Ativo' },
  { id: 'a4', nome: 'Ana Oliveira', dataMatricula: '2026-03-20', telefone: '(11) 96666-4444', status: 'Inativo' },
];

export const mockRecadosEbd: RecadoEbd[] = [
  {
    id: 'r1',
    titulo: 'Aviso sobre a próxima aula',
    mensagem: 'Neste domingo, não esqueçam de trazer a Bíblia e o material da lição 4. Faremos uma dinâmica em grupo.',
    autor: 'Pastor Marcos',
    data: '2026-08-14T10:00:00Z',
  },
  {
    id: 'r2',
    titulo: 'Leitura Recomendada',
    mensagem: 'Leiam os capítulos 1 a 3 de Efésios para podermos debater com mais profundidade.',
    autor: 'Prof. Lucas',
    data: '2026-08-10T15:30:00Z',
  }
];

export const mockMateriaisEbd: MaterialEbd[] = [
  {
    id: 'm1',
    titulo: 'Apostila - Trimestre 3 (Efésios)',
    descricao: 'Material completo com os estudos das cartas paulinas.',
    tipo: 'PDF',
    url: '#', // Mock link
    data: '2026-07-01T08:00:00Z',
  },
  {
    id: 'm2',
    titulo: 'Slides da Lição 3',
    descricao: 'Resumo apresentado na aula passada.',
    tipo: 'Link',
    url: '#',
    data: '2026-08-09T18:00:00Z',
  }
];
