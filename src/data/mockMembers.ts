export type Role = 'Presidente' | 'Pastor' | 'Lider' | 'Membro' | 'Visitante';

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  ministry?: string;
  joinDate: string;
  baptismDate?: string;
  status: 'Ativo' | 'Inativo' | 'Visitante';
}

export const mockMembers: Member[] = [
  {
    id: '1',
    name: 'Pastor Marcos Silva',
    email: 'marcos@bereana.com',
    phone: '(11) 99999-1111',
    role: 'Presidente',
    joinDate: '2010-01-15',
    status: 'Ativo',
  },
  {
    id: '2',
    name: 'João Pedro',
    email: 'joao.pedro@email.com',
    phone: '(11) 98888-2222',
    role: 'Lider',
    ministry: 'Jovens',
    joinDate: '2015-06-20',
    baptismDate: '2016-12-10',
    status: 'Ativo',
  },
  {
    id: '3',
    name: 'Maria das Graças',
    email: 'maria.gracas@email.com',
    phone: '(11) 97777-3333',
    role: 'Lider',
    ministry: 'Mulheres',
    joinDate: '2012-03-05',
    baptismDate: '2013-05-12',
    status: 'Ativo',
  },
  {
    id: '4',
    name: 'Lucas Almeida',
    email: 'lucas.almeida@email.com',
    phone: '(11) 96666-4444',
    role: 'Membro',
    ministry: 'Louvor',
    joinDate: '2021-08-14',
    baptismDate: '2022-04-17',
    status: 'Ativo',
  },
  {
    id: '5',
    name: 'Ana Carolina',
    email: 'ana.carolina@email.com',
    phone: '(11) 95555-5555',
    role: 'Visitante',
    joinDate: '2023-11-05',
    status: 'Visitante',
  }
];
