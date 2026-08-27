'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './novo.module.css';

export default function NovoPedidoOracaoPage() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app we would save to DB here
    alert('Pedido de oração criado com sucesso!');
    router.push('/pedidos-oracao');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Novo Pedido de Oração</h1>
        <p className={styles.subtitle}>Compartilhe o seu pedido para que a igreja possa orar por você.</p>
      </header>

      <div className={styles.formCard}>
        <form className={styles.form} onSubmit={handleSubmit}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Título do Pedido</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="Ex: Oração por saúde, Desemprego, Causa na justiça..." 
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Detalhes do Pedido</label>
            <textarea 
              className={styles.textarea} 
              placeholder="Descreva o seu pedido para que possamos interceder com mais detalhes..."
              required
            ></textarea>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Visibilidade</label>
            <select className={styles.select} required defaultValue="publico">
              <option value="publico">Público (Visível para todos os membros)</option>
              <option value="privado">Privado (Visível apenas para Pastores e Líderes)</option>
            </select>
            <p className={styles.helpText}>
              Pedidos privados só podem ser vistos pela equipe pastoral e você não receberá respostas de membros comuns.
            </p>
          </div>

          <div className={styles.formActions}>
            <Link href="/pedidos-oracao" className={styles.secondaryButton}>
              Cancelar
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Enviar Pedido
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
