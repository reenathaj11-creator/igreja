'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import styles from './escalas.module.css';

type Ministerio = 'Louvor' | 'Mídia' | 'Tecnologia' | 'Recepção' | 'Diaconato' | 'Infantil' | 'Todos';
const ALL_MINISTERIOS: Ministerio[] = ['Louvor', 'Mídia', 'Tecnologia', 'Recepção', 'Diaconato', 'Infantil'];

export default function EscalasPage() {
  const { role, userName } = useAuth();
  const [escalas, setEscalas] = useState<any[]>([]);
  const [filtroMinisterio, setFiltroMinisterio] = useState<Ministerio | 'Todos'>('Todos');
  const supabase = createClient();

  useEffect(() => {
    fetchEscalas();
  }, []);

  async function fetchEscalas() {
    const { data, error } = await supabase
      .from('escalas')
      .select(`
        *,
        membros:escala_membros(*)
      `)
      .order('data', { ascending: true });

    if (!error && data) {
      setEscalas(data);
    }
  }

  const handleUpdateStatus = async (escalaId: string, membroId: string, novoStatus: string, tableId: string) => {
    // Optimistic update
    setEscalas(prev => prev.map(esc => {
      if (esc.id === escalaId) {
        return {
          ...esc,
          membros: esc.membros.map((m: any) => m.id === tableId ? { ...m, status: novoStatus } : m)
        };
      }
      return esc;
    }));

    // Actual DB update
    await supabase
      .from('escala_membros')
      .update({ status: novoStatus })
      .eq('id', tableId);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmado': return '✅';
      case 'recusado': return '❌';
      default: return '⏳';
    }
  };

  // Minhas Escalas (Onde o usuário logado está)
  const minhasEscalas = escalas.filter(esc => esc.membros?.some((m: any) => m.membro_nome === userName));
  
  // Escalas Gerais Filtradas
  const escalasFiltradas = filtroMinisterio === 'Todos' 
    ? escalas 
    : escalas.filter(esc => esc.ministerio === filtroMinisterio);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Escalas de Serviço</h1>
          <p className={styles.subtitle}>Confira as escalas dos ministérios e confirme sua presença.</p>
        </div>
        {role === 'admin' && (
          <Link href="/escalas/nova" className={styles.primaryButton}>
            + Montar Escala
          </Link>
        )}
      </header>

      {minhasEscalas.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Minhas Escalas</h2>
          <div className={styles.cardsGrid}>
            {minhasEscalas.map(escala => {
              const minhaAtribuicao = escala.membros.find((m: any) => m.membro_nome === userName);
              if (!minhaAtribuicao) return null;

              return (
                <div key={`minha-${escala.id}`} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <span className={styles.ministryBadge}>{escala.ministerio}</span>
                    <span className={styles.cardDate}>
                      {new Date(escala.data).toLocaleDateString('pt-BR')} às {new Date(escala.data).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit', timeZone: 'UTC'})}
                    </span>
                  </div>
                  <h3 className={styles.eventName}>{escala.evento_nome}</h3>
                  
                  <div className={styles.memberList}>
                    <div className={styles.memberItem}>
                      <div>
                        <span className={styles.memberName}>Sua Função:</span>
                        <span className={styles.memberRole}>{minhaAtribuicao.funcao}</span>
                      </div>
                      <span className={`${styles.statusIcon} ${styles[minhaAtribuicao.status]}`}>
                        {getStatusIcon(minhaAtribuicao.status)}
                      </span>
                    </div>
                  </div>

                  {minhaAtribuicao.status === 'pendente' && (
                    <div className={styles.actionButtons}>
                      <button 
                        className={styles.declineBtn}
                        onClick={() => handleUpdateStatus(escala.id, minhaAtribuicao.membro_id, 'recusado', minhaAtribuicao.id)}
                      >
                        Recusar
                      </button>
                      <button 
                        className={styles.confirmBtn}
                        onClick={() => handleUpdateStatus(escala.id, minhaAtribuicao.membro_id, 'confirmado', minhaAtribuicao.id)}
                      >
                        Confirmar
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Todas as Escalas</h2>
        
        <div className={styles.filterBar}>
          <button 
            className={`${styles.filterBtn} ${filtroMinisterio === 'Todos' ? styles.active : ''}`}
            onClick={() => setFiltroMinisterio('Todos')}
          >
            Todos
          </button>
          {ALL_MINISTERIOS.map(min => (
            <button 
              key={min}
              className={`${styles.filterBtn} ${filtroMinisterio === min ? styles.active : ''}`}
              onClick={() => setFiltroMinisterio(min)}
            >
              {min}
            </button>
          ))}
        </div>

        <div className={styles.cardsGrid}>
          {escalasFiltradas.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>Nenhuma escala encontrada para este ministério.</p>
          ) : (
            escalasFiltradas.map(escala => (
              <div key={escala.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.ministryBadge}>{escala.ministerio}</span>
                  <span className={styles.cardDate}>
                    {new Date(escala.data).toLocaleDateString('pt-BR')} às {new Date(escala.data).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit', timeZone: 'UTC'})}
                  </span>
                </div>
                <h3 className={styles.eventName}>{escala.evento_nome}</h3>
                
                <div className={styles.memberList}>
                  {escala.membros?.map((membro: any) => (
                    <div key={membro.id} className={styles.memberItem}>
                      <div>
                        <span className={styles.memberName}>{membro.membro_nome}</span>
                        <span className={styles.memberRole}>{membro.funcao}</span>
                      </div>
                      <span 
                        className={`${styles.statusIcon} ${styles[membro.status]}`} 
                        title={`Status: ${membro.status}`}
                      >
                        {getStatusIcon(membro.status)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

    </div>
  );
}
