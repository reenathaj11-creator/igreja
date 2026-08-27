'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import styles from './financeiro.module.css';

export default function FinanceiroPage() {
  const { role } = useAuth();
  
  const [transacoes, setTransacoes] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTipo, setModalTipo] = useState<'Receita' | 'Despesa'>('Receita');
  const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    data: new Date().toISOString().split('T')[0]
  });
  
  const supabase = createClient();

  useEffect(() => {
    fetchTransacoes();
  }, []);
  
  async function fetchTransacoes() {
    const { data, error } = await supabase
      .from('financas_transacoes')
      .select('*')
      .order('data', { ascending: false });
      
    if (!error && data) {
      setTransacoes(data);
    }
  }

  if (role !== 'admin') {
    return <div style={{ padding: '4rem', textAlign: 'center' }}>Acesso restrito.</div>;
  }

  const handleApprove = async (id: string) => {
    // Optimistic
    setTransacoes(transacoes.map(t => t.id === id ? { ...t, status: 'Confirmado' } : t));
    await supabase.from('financas_transacoes').update({ status: 'Confirmado' }).eq('id', id);
  };

  const handleReject = async (id: string) => {
    setTransacoes(transacoes.map(t => t.id === id ? { ...t, status: 'Cancelado' } : t));
    await supabase.from('financas_transacoes').update({ status: 'Cancelado' }).eq('id', id);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Deseja excluir este registro?')) {
      setTransacoes(transacoes.filter(t => t.id !== id));
      await supabase.from('financas_transacoes').delete().eq('id', id);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricao || !formData.valor || !formData.data) return;

    const novaData = new Date(formData.data).toISOString();
    
    const { data, error } = await supabase
      .from('financas_transacoes')
      .insert([
        {
          membro_nome: 'Registro Manual',
          campanha_titulo: formData.descricao,
          valor: parseFloat(formData.valor),
          data: novaData,
          forma_pagamento: 'Registro Manual',
          status: 'Confirmado',
          tipo: modalTipo
        }
      ])
      .select()
      .single();

    if (!error && data) {
      setTransacoes([data, ...transacoes]);
    }
    
    setIsModalOpen(false);
    setFormData({ descricao: '', valor: '', data: new Date().toISOString().split('T')[0] });
  };

  // Cálculos apenas das confirmadas
  const confirmadas = transacoes.filter(t => t.status === 'Confirmado');
  const totalReceitas = confirmadas.filter(t => t.tipo === 'Receita').reduce((acc, t) => acc + Number(t.valor), 0);
  const totalDespesas = confirmadas.filter(t => t.tipo === 'Despesa').reduce((acc, t) => acc + Number(t.valor), 0);
  const saldoCaixa = totalReceitas - totalDespesas;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Financeiro</h1>
          <p className={styles.subtitle}>Gestão de receitas e despesas</p>
        </div>
        <div className={styles.actionButtons}>
          <button className={styles.btnReceita} onClick={() => { setModalTipo('Receita'); setIsModalOpen(true); }}>
            + Receita
          </button>
          <button className={styles.btnDespesa} onClick={() => { setModalTipo('Despesa'); setIsModalOpen(true); }}>
            + Despesa
          </button>
        </div>
      </header>

      <div className={styles.cardsContainer}>
        <div className={`${styles.card} ${styles.cardReceita}`}>
          <div className={styles.cardIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
          </div>
          <div className={styles.cardContent}>
            <span className={styles.cardLabel}>Total Receitas</span>
            <span className={styles.cardValue} style={{ color: 'var(--success)' }}>R$ {totalReceitas.toFixed(2).replace('.', ',')}</span>
          </div>
        </div>

        <div className={`${styles.card} ${styles.cardDespesa}`}>
          <div className={styles.cardIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
          </div>
          <div className={styles.cardContent}>
            <span className={styles.cardLabel}>Total Despesas</span>
            <span className={styles.cardValue} style={{ color: 'var(--error)' }}>R$ {totalDespesas.toFixed(2).replace('.', ',')}</span>
          </div>
        </div>

        <div className={`${styles.card} ${styles.cardSaldo}`}>
          <div className={styles.cardIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <div className={styles.cardContent}>
            <span className={styles.cardLabel}>Saldo em Caixa</span>
            <span className={styles.cardValue} style={{ color: saldoCaixa >= 0 ? 'var(--success)' : 'var(--error)' }}>
              R$ {saldoCaixa.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>
      </div>

      <section className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h2 className={styles.tableTitle}>Histórico Financeiro</h2>
          <p className={styles.tableSubtitle}>Confirmação e registro de movimentações</p>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Data</th>
              <th>Descrição</th>
              <th>Categoria</th>
              <th>Status</th>
              <th>Valor</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {transacoes.map((t) => (
              <tr key={t.id}>
                <td>
                  {new Date(t.data).toLocaleDateString('pt-BR')} <br/>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(t.data).toLocaleTimeString('pt-BR', { hour: '2-digit', minute:'2-digit', timeZone: 'UTC' })}
                  </span>
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{t.campanha_titulo}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.forma_pagamento}</div>
                </td>
                <td>
                  <span className={`${styles.badge} ${t.tipo === 'Receita' ? styles.badgeReceita : styles.badgeDespesa}`}>
                    {t.tipo}
                  </span>
                </td>
                <td>
                  <span className={`${styles.badge} ${
                    t.status === 'Confirmado' ? styles.badgeConfirmado : 
                    t.status === 'Pendente' ? styles.badgePendente : styles.badgeCancelado
                  }`}>
                    {t.status}
                  </span>
                </td>
                <td>
                  <span className={t.tipo === 'Receita' ? styles.valorReceita : styles.valorDespesa}>
                    {t.tipo === 'Receita' ? '+' : '-'} R$ {Number(t.valor).toFixed(2).replace('.', ',')}
                  </span>
                </td>
                <td>
                  <div className={styles.actions}>
                    {t.status === 'Pendente' && (
                      <>
                        <button className={`${styles.actionBtn} ${styles.approve}`} onClick={() => handleApprove(t.id)} title="Aprovar">✓</button>
                        <button className={`${styles.actionBtn} ${styles.reject}`} onClick={() => handleReject(t.id)} title="Rejeitar">✕</button>
                      </>
                    )}
                    <button className={`${styles.actionBtn} ${styles.delete}`} onClick={() => handleDelete(t.id)} title="Excluir">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {transacoes.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>Nenhum registro encontrado.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3 className={styles.modalTitle}>Adicionar {modalTipo}</h3>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Descrição</label>
                <input 
                  type="text" 
                  value={formData.descricao} 
                  onChange={e => setFormData({...formData, descricao: e.target.value})}
                  placeholder="Ex: Mensalidade, Compra de materiais..."
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Valor (R$)</label>
                <input 
                  type="number" 
                  min="0.01" 
                  step="0.01"
                  value={formData.valor} 
                  onChange={e => setFormData({...formData, valor: e.target.value})}
                  placeholder="0.00"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label>Data</label>
                <input 
                  type="date" 
                  value={formData.data} 
                  onChange={e => setFormData({...formData, data: e.target.value})}
                  required
                />
              </div>
              <div className={styles.modalActions}>
                <button type="button" className={styles.btnCancel} onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className={modalTipo === 'Receita' ? styles.btnReceita : styles.btnDespesa}>
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
