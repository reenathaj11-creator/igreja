'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
// Reusing configuracoes styles for consistency
import styles from '../../configuracoes/configuracoes.module.css';

export default function NovaCampanhaPage() {
  const router = useRouter();
  const { role } = useAuth();
  
  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.card} style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Acesso Negado</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Apenas administradores podem criar campanhas financeiras.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/contribuicoes" className={styles.primaryButton}>Voltar</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Campanha criada com sucesso!');
    router.push('/contribuicoes');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Nova Campanha de Arrecadação</h1>
        <p className={styles.subtitle}>Crie propósitos específicos para ofertas voluntárias.</p>
      </header>

      <div className={styles.card}>
        <form className={styles.form} onSubmit={handleSubmit}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Título da Campanha</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="Ex: Reforma do Teto, Missões Nordeste..." 
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Descrição / Propósito</label>
            <textarea 
              className={styles.input} 
              placeholder="Explique o motivo da arrecadação..."
              style={{ minHeight: '100px', resize: 'vertical' }}
              required 
            ></textarea>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Meta de Arrecadação (R$) - Opcional</label>
            <input 
              type="number" 
              min="0"
              step="0.01"
              className={styles.input} 
              placeholder="0.00"
            />
          </div>

          <div className={styles.formActions} style={{ gap: '1rem' }}>
            <Link href="/contribuicoes" className={styles.primaryButton} style={{ backgroundColor: 'transparent', color: 'var(--text)', border: '1px solid var(--border)' }}>
              Cancelar
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Ativar Campanha
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
