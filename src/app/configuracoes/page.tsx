'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import styles from './configuracoes.module.css';

export default function ConfiguracoesPage() {
  const { role } = useAuth();
  
  const [chavePix, setChavePix] = useState('');
  const [titularPix, setTitularPix] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Carregar configurações salvas no mock
    const savedChave = localStorage.getItem('igreja_chave_pix') || '00.000.000/0001-00';
    const savedTitular = localStorage.getItem('igreja_titular_pix') || 'Igreja Batista Bereana';
    setChavePix(savedChave);
    setTitularPix(savedTitular);
  }, []);

  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.card} style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Acesso Negado</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Apenas administradores podem acessar as configurações do sistema.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/" className={styles.primaryButton}>Voltar ao Início</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSavePix = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('igreja_chave_pix', chavePix);
    localStorage.setItem('igreja_titular_pix', titularPix);
    
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Configurações do Sistema</h1>
        <p className={styles.subtitle}>Gerencie as integrações e chaves da igreja.</p>
      </header>

      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Configuração de Recebimentos (PIX)</h2>
        <form className={styles.form} onSubmit={handleSavePix}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Chave PIX da Igreja (CNPJ, Email, Celular ou Aleatória)</label>
            <input 
              type="text" 
              className={styles.input} 
              value={chavePix}
              onChange={(e) => setChavePix(e.target.value)}
              placeholder="Ex: 12.345.678/0001-90"
              required 
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Nome do Titular da Conta</label>
            <input 
              type="text" 
              className={styles.input} 
              value={titularPix}
              onChange={(e) => setTitularPix(e.target.value)}
              placeholder="Ex: Igreja Batista Bereana"
              required 
            />
          </div>

          <div className={styles.formActions}>
            <button type="submit" className={styles.primaryButton}>
              Salvar Configurações
            </button>
          </div>
          
          {showSuccess && (
            <div className={styles.message}>
              Chave PIX atualizada com sucesso! Esta chave será exibida no menu Finanças para todos os membros.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
