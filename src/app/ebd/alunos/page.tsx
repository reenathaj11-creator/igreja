'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { mockAlunosEbd, AlunoEbd } from '@/data/mockEbd';
import styles from '../ebd.module.css';

export default function EbdAlunosPage() {
  const { role } = useAuth();
  
  const [alunos, setAlunos] = useState<AlunoEbd[]>(mockAlunosEbd);
  const [showForm, setShowForm] = useState(false);
  
  const [novoNome, setNovoNome] = useState('');
  const [novoTelefone, setNovoTelefone] = useState('');

  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.card} style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Acesso Negado</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Apenas administradores ou professores podem gerenciar alunos.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/ebd" className={styles.primaryButton}>Voltar para o Mural</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleMatricular = (e: React.FormEvent) => {
    e.preventDefault();
    const novoAluno: AlunoEbd = {
      id: Math.random().toString(),
      nome: novoNome,
      telefone: novoTelefone,
      dataMatricula: new Date().toISOString().split('T')[0],
      status: 'Ativo'
    };
    
    setAlunos([novoAluno, ...alunos]);
    setNovoNome('');
    setNovoTelefone('');
    setShowForm(false);
    alert('Aluno matriculado com sucesso!');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Gestão de Alunos</h1>
          <p className={styles.subtitle}>Matrículas da Escola Bíblica.</p>
        </div>
        
        <div className={styles.buttonGroup}>
          <Link href="/ebd" className={styles.secondaryButton}>
            Voltar
          </Link>
          <button className={styles.primaryButton} onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancelar' : '+ Cadastrar Aluno'}
          </button>
        </div>
      </header>

      {showForm && (
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Nova Matrícula</h2>
          <form className={styles.form} onSubmit={handleMatricular}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>Nome Completo</label>
              <input 
                type="text" 
                className={styles.input} 
                value={novoNome}
                onChange={(e) => setNovoNome(e.target.value)}
                required 
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label className={styles.label}>Telefone (Whatsapp)</label>
              <input 
                type="text" 
                className={styles.input} 
                value={novoTelefone}
                onChange={(e) => setNovoTelefone(e.target.value)}
                required 
              />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button type="submit" className={styles.primaryButton}>Confirmar Matrícula</button>
            </div>
          </form>
        </div>
      )}

      <div className={styles.card}>
        <div className={styles.list}>
          {alunos.map(aluno => (
            <div key={aluno.id} className={styles.listItem}>
              <div className={styles.itemMain}>
                <span className={styles.itemName}>{aluno.nome}</span>
                <span className={styles.itemSub}>
                  Matriculado em: {new Date(aluno.dataMatricula).toLocaleDateString('pt-BR')} • {aluno.telefone}
                </span>
              </div>
              <div>
                <span className={`${styles.badge} ${aluno.status === 'Ativo' ? styles.success : styles.error}`}>
                  {aluno.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
