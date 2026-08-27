'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import styles from '../../noticias/novo/novo.module.css';

// Mock list of members to add to the scale
const MEMBROS = [
  'João da Silva',
  'Maria Santos',
  'Carlos Mendes',
  'Ana Oliveira',
  'Fernanda Lima',
  'Lucas Souza',
  'Pastor Marcos'
];

export default function NovaEscalaPage() {
  const router = useRouter();
  const { role } = useAuth();
  
  const [membrosSelecionados, setMembrosSelecionados] = useState<{nome: string, funcao: string}[]>([{nome: '', funcao: ''}]);

  // Bloqueio de Admin
  if (role !== 'admin') {
    return (
      <div className={styles.container}>
        <div className={styles.formCard} style={{ textAlign: 'center', padding: '4rem' }}>
          <h2>Acesso Negado</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Apenas administradores podem criar escalas.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/escalas" className={styles.primaryButton}>Voltar</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddMember = () => {
    setMembrosSelecionados([...membrosSelecionados, {nome: '', funcao: ''}]);
  };

  const handleMemberChange = (index: number, field: 'nome' | 'funcao', value: string) => {
    const newMembers = [...membrosSelecionados];
    newMembers[index][field] = value;
    setMembrosSelecionados(newMembers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Escala criada e membros notificados!');
    router.push('/escalas');
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Montar Nova Escala</h1>
        <p className={styles.subtitle}>Crie uma escala e atribua funções aos membros.</p>
      </header>

      <div className={styles.formCard}>
        <form className={styles.form} onSubmit={handleSubmit}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Ministério</label>
            <select className={styles.select} required>
              <option value="Louvor">Louvor</option>
              <option value="Mídia">Mídia</option>
              <option value="Tecnologia">Tecnologia</option>
              <option value="Recepção">Recepção</option>
              <option value="Diaconato">Diaconato</option>
              <option value="Infantil">Infantil</option>
            </select>
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Nome do Evento / Culto</label>
            <input 
              type="text" 
              className={styles.input} 
              placeholder="Ex: Culto de Domingo, EBD..." 
              required 
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className={styles.inputGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Data</label>
              <input type="date" className={styles.input} required />
            </div>
            
            <div className={styles.inputGroup} style={{ flex: 1 }}>
              <label className={styles.label}>Horário</label>
              <input type="time" className={styles.input} required />
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '1rem 0' }} />
          
          <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Equipe / Membros Escalados</h3>
          
          {membrosSelecionados.map((membro, index) => (
            <div key={index} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
              <div className={styles.inputGroup} style={{ flex: 1 }}>
                <label className={styles.label}>Membro</label>
                <select 
                  className={styles.select} 
                  required
                  value={membro.nome}
                  onChange={(e) => handleMemberChange(index, 'nome', e.target.value)}
                >
                  <option value="">Selecione um membro...</option>
                  {MEMBROS.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className={styles.inputGroup} style={{ flex: 1 }}>
                <label className={styles.label}>Função</label>
                <input 
                  type="text" 
                  className={styles.input} 
                  placeholder="Ex: Teclado, Porta Principal..." 
                  required 
                  value={membro.funcao}
                  onChange={(e) => handleMemberChange(index, 'funcao', e.target.value)}
                />
              </div>
            </div>
          ))}

          <div>
            <button 
              type="button" 
              className={styles.secondaryButton} 
              onClick={handleAddMember}
              style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
            >
              + Adicionar Membro à Equipe
            </button>
          </div>

          <div className={styles.formActions}>
            <Link href="/escalas" className={styles.secondaryButton}>
              Cancelar
            </Link>
            <button type="submit" className={styles.primaryButton}>
              Salvar e Notificar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
