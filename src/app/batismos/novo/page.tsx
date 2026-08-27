'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import styles from '../batismos.module.css';

export default function NovoBatismoPage() {
  const router = useRouter();
  const { role } = useAuth();

  if (role !== 'admin') {
    return (
      <div className={styles.container} style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Acesso Restrito</h2>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
          Apenas administradores podem criar novos eventos de batismo.
        </p>
        <Link href="/batismos" className={styles.primaryButton} style={{ display: 'inline-block', marginTop: '2rem', textDecoration: 'none' }}>
          Voltar para Batismos
        </Link>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    alert('Evento de batismo criado com sucesso!');
    router.push('/batismos/3'); // Redirect to a fake new event ID
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Novo Evento de Batismo</h1>
          <p className={styles.subtitle}>
            <Link href="/batismos" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              &larr; Voltar
            </Link>
          </p>
        </div>
      </header>

      <div className={styles.tableContainer} style={{ padding: '2rem' }}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '600px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Nome do Evento</label>
            <input 
              type="text" 
              required
              placeholder="Ex: Batismo nas Águas - Verão"
              style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Data</label>
              <input 
                type="date" 
                required
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Status</label>
              <select style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}>
                <option value="Agendado">Agendado</option>
                <option value="Realizado">Realizado</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Pastor Responsável</label>
            <input 
              type="text" 
              required
              placeholder="Nome do Pastor"
              style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
            />
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button type="submit" className={styles.primaryButton}>Salvar e Adicionar Membros</button>
          </div>
        </form>
      </div>
    </div>
  );
}
