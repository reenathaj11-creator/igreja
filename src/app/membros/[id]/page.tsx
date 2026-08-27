import styles from '../membros.module.css';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';

export default async function MembroDetalhesPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const supabase = await createClient();
  
  const { data: member, error } = await supabase
    .from('membros')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !member) {
    notFound();
  }

  const avatarChar = member.nome ? member.nome.charAt(0).toUpperCase() : '?';

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Detalhes do Membro</h1>
          <p className={styles.subtitle}>Informações completas do cadastro.</p>
        </div>
        <Link href="/membros" className={styles.secondaryButton}>
          Voltar para Lista
        </Link>
      </header>

      <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border)', marginTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--border)' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--primary)', 
            color: 'white', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '2rem', 
            fontWeight: 'bold' 
          }}>
            {avatarChar}
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem', color: 'var(--text)' }}>{member.nome}</h2>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem', padding: '0.25rem 0.75rem', borderRadius: '1rem', backgroundColor: 'var(--primary)', color: 'white', fontWeight: 600 }}>
                {member.cargo}
              </span>
              <span className={`${styles.statusBadge} ${styles[member.status?.toLowerCase()] || ''}`}>
                {member.status}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Contato
            </h3>
            <p style={{ marginBottom: '0.5rem' }}><strong>E-mail:</strong> {member.email || 'Não informado'}</p>
            <p><strong>Telefone:</strong> {member.telefone || 'Não informado'}</p>
          </div>

          <div>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Eclesiástico
            </h3>
            <p style={{ marginBottom: '0.5rem' }}><strong>Ministério:</strong> {member.ministerio || 'Nenhum'}</p>
            <p style={{ marginBottom: '0.5rem' }}><strong>Data de Entrada:</strong> {member.data_admissao ? new Date(member.data_admissao).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : 'Não informada'}</p>
            <p><strong>Batizado:</strong> {member.data_batismo ? `Sim, em ${new Date(member.data_batismo).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}` : 'Não'}</p>
          </div>
          
          {member.data_nascimento && (
            <div>
              <h3 style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                Pessoal
              </h3>
              <p><strong>Nascimento:</strong> {new Date(member.data_nascimento).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
