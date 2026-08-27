import styles from './membros.module.css';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function MembrosPage() {
  const supabase = await createClient();
  const { data: members, error } = await supabase
    .from('membros')
    .select('*')
    .order('nome', { ascending: true });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Membresia</h1>
          <p className={styles.subtitle}>Gestão de membros, líderes e visitantes.</p>
        </div>
        <Link href="/membros/novo" className={styles.primaryButton}>+ Novo Membro</Link>
      </header>

      <div className={styles.filters}>
        <input 
          type="text" 
          placeholder="Buscar por nome, e-mail ou telefone..." 
          className={styles.searchInput} 
        />
        <select className={styles.select}>
          <option value="">Todos os Status</option>
          <option value="ativo">Ativos</option>
          <option value="inativo">Inativos</option>
          <option value="visitante">Visitantes</option>
        </select>
        <select className={styles.select}>
          <option value="">Todos os Ministérios</option>
          <option value="jovens">Jovens</option>
          <option value="mulheres">Mulheres</option>
          <option value="louvor">Louvor</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Contato</th>
              <th>Cargo / Ministério</th>
              <th>Status</th>
              <th>Data de Entrada</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {members && members.length > 0 ? (
              members.map((member) => (
                <tr key={member.id}>
                  <td>
                    <div className={styles.memberInfo}>
                      <div className={styles.avatar}>
                        {member.nome ? member.nome.charAt(0).toUpperCase() : '?'}
                      </div>
                      <div>
                        <div className={styles.memberName}>{member.nome}</div>
                        <div className={styles.memberEmail}>{member.email || '-'}</div>
                      </div>
                    </div>
                  </td>
                  <td>{member.telefone || '-'}</td>
                  <td>
                    <div className={styles.roleContainer}>
                      <span className={styles.role}>{member.cargo}</span>
                      {member.ministerio && <span className={styles.ministry}>{member.ministerio}</span>}
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[member.status?.toLowerCase()] || ''}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>
                    {member.data_admissao 
                      ? new Date(member.data_admissao).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) 
                      : '-'}
                  </td>
                  <td>
                    <Link href={`/membros/${member.id}`} className={styles.actionButton} style={{ display: 'inline-block', textDecoration: 'none' }}>
                      Ver Detalhes
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                  Nenhum membro encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
