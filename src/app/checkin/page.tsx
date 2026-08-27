'use client';

import { useState } from 'react';
import styles from './checkin.module.css';

export default function CheckinPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleCheckin = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simula uma chamada à API para o usuário logado
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.successMessage}>
            <div style={{ fontSize: '4rem' }}>✅</div>
            <h1 className={styles.title}>Check-in Realizado!</h1>
            <p className={styles.subtitle}>
              Sua presença no culto foi confirmada com sucesso.<br/>
              Deus abençoe sua vida!
            </p>
          </div>
          <button 
            className={styles.primaryButton} 
            onClick={() => setStatus('idle')}
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>⛪</div>
        <h1 className={styles.title}>Presença</h1>
        <p className={styles.subtitle}>
          Olá! Confirme sua presença hoje.
        </p>

        <form onSubmit={handleCheckin}>
          <button 
            type="submit" 
            className={styles.primaryButton}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Confirmando...' : 'Confirmar Minha Presença'}
          </button>
        </form>
      </div>
    </div>
  );
}
