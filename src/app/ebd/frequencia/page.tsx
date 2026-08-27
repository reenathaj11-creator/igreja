'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { mockAlunosEbd } from '@/data/mockEbd';
import styles from '../ebd.module.css';

export default function EbdFrequenciaPage() {
  const { role } = useAuth();
  
  // Apenas alunos ativos
  const alunosAtivos = mockAlunosEbd.filter(a => a.status === 'Ativo');
  
  const [dataAula, setDataAula] = useState(new Date().toISOString().split('T')[0]);
  const [presencas, setPresencas] = useState<Record<string, boolean>>({});

  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.card} style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Acesso Negado</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Apenas administradores ou professores podem registrar a frequência.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/ebd" className={styles.primaryButton}>Voltar para o Mural</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleTogglePresenca = (alunoId: string) => {
    setPresencas(prev => ({
      ...prev,
      [alunoId]: !prev[alunoId]
    }));
  };

  const handleSalvarFrequencia = () => {
    const totalPresentes = Object.values(presencas).filter(Boolean).length;
    alert(`Frequência do dia ${dataAula.split('-').reverse().join('/')} salva com sucesso!\nTotal de presentes: ${totalPresentes}`);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Chamada da Aula</h1>
          <p className={styles.subtitle}>Registre a presença dos alunos.</p>
        </div>
        
        <div className={styles.buttonGroup}>
          <Link href="/ebd" className={styles.secondaryButton}>
            Voltar
          </Link>
          <button className={styles.primaryButton} onClick={handleSalvarFrequencia}>
            Salvar Frequência
          </button>
        </div>
      </header>

      <div className={styles.card}>
        <div style={{ marginBottom: '2rem', maxWidth: '300px' }}>
          <label className={styles.label}>Data da Aula</label>
          <input 
            type="date" 
            className={styles.input} 
            value={dataAula}
            onChange={(e) => setDataAula(e.target.value)}
            style={{ width: '100%', marginTop: '0.5rem' }}
          />
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className={styles.attendanceTable}>
            <thead>
              <tr>
                <th style={{ width: '60px', textAlign: 'center' }}>Status</th>
                <th>Nome do Aluno</th>
                <th>Telefone</th>
              </tr>
            </thead>
            <tbody>
              {alunosAtivos.map(aluno => (
                <tr key={aluno.id}>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="checkbox" 
                      className={styles.checkbox}
                      checked={!!presencas[aluno.id]}
                      onChange={() => handleTogglePresenca(aluno.id)}
                    />
                  </td>
                  <td style={{ fontWeight: 500 }}>{aluno.nome}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{aluno.telefone}</td>
                </tr>
              ))}
              
              {alunosAtivos.length === 0 && (
                <tr>
                  <td colSpan={3} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    Nenhum aluno ativo encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
