'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import styles from './novo.module.css';

export default function NovoMuralPage() {
  const router = useRouter();
  const { role } = useAuth();

  // Se não for admin, nem deveria renderizar o form, mas vamos fazer um bloqueio simples na UI
  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          <div className={styles.emptyStateIcon}>⚠️</div>
          <h3>Acesso Restrito</h3>
          <p className={styles.emptyStateText}>
            Apenas administradores podem criar avisos e eventos nas notícias.
          </p>
          <Link href="/noticias" className={styles.primaryButton}>Voltar para Notícias</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Aviso criado com sucesso!');
    router.push('/noticias');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Novo Aviso / Evento</h1>
        <p className={styles.subtitle}>Crie uma nova comunicação para o mural da igreja.</p>
      </header>

      <div className={styles.formCard}>
        <form className={styles.form} onSubmit={handleSubmit}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Tipo de Comunicação</label>
            <select className={styles.select} required defaultValue="Aviso">
              <option value="Aviso">Aviso Geral</option>
              <option value="Evento">Evento / Programação</option>
              <option value="Campanha">Campanha</option>
              <option value="Importante">Aviso Importante (Urgente)</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Título</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="Ex: Culto de Jovens, Doação de Agasalhos..." 
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Data de Referência (Opcional)</label>
            <input 
              type="date" 
              className={styles.input} 
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Descrição Completa</label>
            <textarea 
              className={styles.textarea} 
              placeholder="Descreva todos os detalhes da comunicação..."
              required
            ></textarea>
          </div>

          <div className={styles.formActions}>
            <Link href="/noticias" className={styles.secondaryButton}>
              Cancelar
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Publicar no Mural
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
