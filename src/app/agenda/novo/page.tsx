'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
// Reusing the same form CSS from mural/novo for consistency
import styles from '../../noticias/novo/novo.module.css';

export default function NovoAgendaPage() {
  const router = useRouter();
  const { role } = useAuth();

  // Bloqueio simples na UI para não-admins
  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.formCard} style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Acesso Negado</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Apenas administradores podem inserir eventos na agenda da igreja.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/agenda" className={styles.primaryButton}>Voltar para a Agenda</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Evento adicionado à agenda com sucesso!');
    router.push('/agenda');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Novo Evento na Agenda</h1>
        <p className={styles.subtitle}>Adicione cultos, reuniões ou conferências à agenda geral da igreja.</p>
      </header>

      <div className={styles.formCard}>
        <form className={styles.form} onSubmit={handleSubmit}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Tipo de Evento</label>
            <select className={styles.select} required defaultValue="Cultos">
              <option value="Cultos">Cultos</option>
              <option value="Vigílias">Vigílias</option>
              <option value="Escola bíblica">Escola bíblica</option>
              <option value="Reuniões de ministérios">Reuniões de ministérios</option>
              <option value="Conferências">Conferências</option>
              <option value="Inscrição em eventos">Inscrição em eventos</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Título do Evento</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="Ex: Culto de Celebração, Congresso de Mulheres..." 
              required 
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className={styles.inputGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Data</label>
              <input 
                type="date" 
                className={styles.input} 
                required
              />
            </div>
            
            <div className={styles.inputGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Horário</label>
              <input 
                type="time" 
                className={styles.input} 
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Local</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="Ex: Templo Principal, Sala 2..." 
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Descrição / Detalhes</label>
            <textarea 
              className={styles.textarea} 
              placeholder="Descreva sobre o que será este evento..."
            ></textarea>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Link para Inscrição (Opcional)</label>
            <input 
              type="url" 
              className={styles.input} 
              placeholder="https://..." 
            />
          </div>

          <div className={styles.formActions}>
            <Link href="/agenda" className={styles.secondaryButton}>
              Cancelar
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Salvar na Agenda
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
