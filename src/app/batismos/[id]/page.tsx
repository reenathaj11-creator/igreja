'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../batismos.module.css';

export default function DetalhesBatismoPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [evento, setEvento] = useState({
    nomeEvento: 'Batismo nas Águas - Primavera',
    data: '2026-10-15',
    pastor: 'Pr. Marcos',
    status: 'Agendado'
  });

  const [candidatos, setCandidatos] = useState([
    { id: 101, nome: 'Ana Costa', idade: 25 },
    { id: 102, nome: 'Lucas Martins', idade: 30 }
  ]);

  const [novoCandidatoNome, setNovoCandidatoNome] = useState('');

  const handleSaveEvento = () => {
    setIsEditing(false);
    alert('Dados do evento atualizados!');
  };

  const handleAddCandidato = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoCandidatoNome) return;
    setCandidatos([...candidatos, { id: Date.now(), nome: novoCandidatoNome, idade: 18 }]);
    setNovoCandidatoNome('');
  };

  const handleRemoveCandidato = (id: number) => {
    setCandidatos(candidatos.filter(c => c.id !== id));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>
            {isEditing ? 'Editar Evento' : evento.nomeEvento}
          </h1>
          <p className={styles.subtitle}>
            <Link href="/batismos" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              &larr; Voltar para Eventos
            </Link>
          </p>
        </div>
        {!isEditing && (
          <button className={styles.primaryButton} onClick={() => setIsEditing(true)}>
            Editar Detalhes do Evento
          </button>
        )}
      </header>

      {/* Detalhes do Evento */}
      <div className={styles.tableContainer} style={{ padding: '2rem', marginBottom: '2rem' }}>
        {isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '600px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Nome do Evento</label>
              <input 
                type="text" 
                value={evento.nomeEvento}
                onChange={e => setEvento({...evento, nomeEvento: e.target.value})}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Data</label>
                <input 
                  type="date" 
                  value={evento.data}
                  onChange={e => setEvento({...evento, data: e.target.value})}
                  style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Status</label>
                <select 
                  value={evento.status}
                  onChange={e => setEvento({...evento, status: e.target.value})}
                  style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}>
                  <option value="Agendado">Agendado</option>
                  <option value="Realizado">Realizado</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Pastor Responsável</label>
              <input 
                type="text" 
                value={evento.pastor}
                onChange={e => setEvento({...evento, pastor: e.target.value})}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
              />
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
              <button className={styles.primaryButton} onClick={handleSaveEvento}>Salvar Alterações</button>
              <button 
                onClick={() => setIsEditing(false)}
                style={{ padding: '0.75rem 1.5rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)', cursor: 'pointer', fontWeight: 600 }}
              >Cancelar</button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Data</p>
              <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>{new Date(evento.data).toLocaleDateString('pt-BR')}</p>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Pastor Responsável</p>
              <p style={{ fontWeight: 600, fontSize: '1.125rem' }}>{evento.pastor}</p>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Status</p>
              <span className={`${styles.badge} ${evento.status === 'Agendado' ? styles.badgePending : ''}`} style={{ fontSize: '1rem' }}>
                {evento.status}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Lista de Candidatos */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '-1rem' }}>Lista de Candidatos ({candidatos.length})</h2>
      
      <div className={styles.tableContainer} style={{ padding: '2rem' }}>
        <form onSubmit={handleAddCandidato} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1, maxWidth: '400px' }}>
            <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Adicionar Candidato</label>
            <input 
              type="text" 
              placeholder="Digite o nome ou busque um membro..."
              value={novoCandidatoNome}
              onChange={e => setNovoCandidatoNome(e.target.value)}
              style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--background)', color: 'var(--text)' }}
            />
          </div>
          <button type="submit" className={styles.primaryButton} disabled={!novoCandidatoNome}>+ Adicionar</button>
        </form>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Idade</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {candidatos.length === 0 && (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                  Nenhum candidato inserido neste evento ainda.
                </td>
              </tr>
            )}
            {candidatos.map(cand => (
              <tr key={cand.id}>
                <td style={{ fontWeight: 500 }}>{cand.nome}</td>
                <td>{cand.idade} anos</td>
                <td>
                  <button 
                    onClick={() => handleRemoveCandidato(cand.id)}
                    style={{ color: 'var(--error)', background: 'transparent', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                  >
                    Remover
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
