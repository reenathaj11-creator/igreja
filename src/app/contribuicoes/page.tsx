'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { mockCampanhas, mockHistorico, Doacao } from '@/data/mockFinancas';
import styles from './contribuicoes.module.css';

export default function FinancasPage() {
  const { role, userName } = useAuth();
  
  const [campanhas, setCampanhas] = useState(mockCampanhas);
  const [historico, setHistorico] = useState<Doacao[]>([]);
  
  const [campanhaSelecionada, setCampanhaSelecionada] = useState(campanhas[0]?.id || '');
  const [valorDoacao, setValorDoacao] = useState('');
  const [chavePix, setChavePix] = useState('Nenhuma chave configurada');
  const [titularPix, setTitularPix] = useState('');
  
  // Fake "Pix payment flow" state
  const [showPixInfo, setShowPixInfo] = useState(false);

  useEffect(() => {
    // Carregar configurações de PIX que o Admin pode ter salvo
    const savedChave = localStorage.getItem('igreja_chave_pix') || 'igreja@exemplo.com';
    const savedTitular = localStorage.getItem('igreja_titular_pix') || 'Igreja Batista Bereana';
    setChavePix(savedChave);
    setTitularPix(savedTitular);

    const savedHistorico = localStorage.getItem('igreja_transacoes');
    if (savedHistorico) {
      setHistorico(JSON.parse(savedHistorico));
    } else {
      setHistorico(mockHistorico);
      localStorage.setItem('igreja_transacoes', JSON.stringify(mockHistorico));
    }

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'igreja_transacoes' && e.newValue) {
        setHistorico(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleDeleteCampanha = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevents selecting the campaign when clicking delete
    if (confirm('Tem certeza que deseja apagar esta campanha?')) {
      const novasCampanhas = campanhas.filter(c => c.id !== id);
      setCampanhas(novasCampanhas);
      if (campanhaSelecionada === id && novasCampanhas.length > 0) {
        setCampanhaSelecionada(novasCampanhas[0].id);
      }
    }
  };

  const handleSimulateDonation = () => {
    if (!valorDoacao || parseFloat(valorDoacao) <= 0) {
      alert('Informe um valor válido.');
      return;
    }
    setShowPixInfo(true);
  };

  const handleConfirmPix = () => {
    const campanha = campanhas.find(c => c.id === campanhaSelecionada);
    const newDoacao: Doacao = {
      id: Math.random().toString(),
      membroId: 'u_curr',
      membroNome: userName,
      campanhaId: campanha?.id || 'dizimo',
      campanhaTitulo: campanha?.titulo || 'Desconhecida',
      valor: parseFloat(valorDoacao),
      data: new Date().toISOString(),
      formaPagamento: 'PIX',
      status: 'Pendente',
      tipo: 'Receita'
    };
    
    const novoHistorico = [newDoacao, ...historico];
    setHistorico(novoHistorico);
    localStorage.setItem('igreja_transacoes', JSON.stringify(novoHistorico));
    window.dispatchEvent(new Event('storage_local'));

    setShowPixInfo(false);
    setValorDoacao('');
    alert('Doação registrada! Aguardando confirmação do administrador. Deus abençoe.');
  };

  // Filtrar histórico apenas do usuário atual
  const meuHistorico = historico.filter(h => h.membroNome === userName);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Finanças</h1>
          <p className={styles.subtitle}>Dízimos, ofertas e campanhas especiais.</p>
        </div>
        {role === 'admin' && (
          <Link href="/contribuicoes/nova-campanha" className={styles.primaryButton}>
            + Nova Campanha
          </Link>
        )}
      </header>

      <div className={styles.grid}>
        
        {/* Painel Esquerdo: Fazer Doação */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Realizar Contribuição</h2>
          
          <div className={styles.card}>
            
            {!showPixInfo ? (
              <div className={styles.donationForm}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>1. Escolha a Campanha ou Propósito</label>
                  <div className={styles.campaignList}>
                    {campanhas.map(c => (
                      <div 
                        key={c.id} 
                        className={`${styles.campaignItem} ${campanhaSelecionada === c.id ? styles.active : ''}`}
                        onClick={() => setCampanhaSelecionada(c.id)}
                      >
                        <div className={styles.campaignTitle}>
                          <span>
                            {c.titulo}
                            {campanhaSelecionada === c.id && <span style={{ marginLeft: '0.5rem' }}>✓</span>}
                          </span>
                          
                          {role === 'admin' && !c.isPadrao && (
                            <button 
                              className={styles.deleteBtn}
                              onClick={(e) => handleDeleteCampanha(e, c.id)}
                              title="Excluir Campanha"
                            >
                              Excluir
                            </button>
                          )}
                        </div>
                        <div className={styles.campaignDesc}>{c.descricao}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.inputGroup} style={{ marginTop: '1rem' }}>
                  <label className={styles.label}>2. Valor da Contribuição (R$)</label>
                  <input 
                    type="number" 
                    min="0.01"
                    step="0.01"
                    className={styles.input} 
                    value={valorDoacao}
                    onChange={(e) => setValorDoacao(e.target.value)}
                    placeholder="0.00"
                  />
                </div>

                <button 
                  className={styles.primaryButton} 
                  style={{ marginTop: '1rem' }}
                  onClick={handleSimulateDonation}
                >
                  Contribuir com PIX
                </button>
              </div>
            ) : (
              <div className={styles.donationForm} style={{ textAlign: 'center' }}>
                <h3 style={{ marginBottom: '0.5rem' }}>Realizar Pagamento</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                  Escaneie o QR Code ou copie a chave PIX para realizar sua contribuição.
                </p>
                
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(chavePix)}`} 
                      alt="QR Code PIX" 
                      style={{ width: '200px', height: '200px', display: 'block' }}
                    />
                  </div>
                </div>

                <div className={styles.pixBox} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1.25rem', background: 'rgba(0,0,0,0.02)', borderRadius: '8px', border: '1px dashed var(--border)', maxWidth: '350px', margin: '0 auto 1.5rem auto' }}>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Chave PIX ({titularPix})</div>
                  <div className={styles.pixKey} style={{ wordBreak: 'break-all', fontWeight: 'bold', userSelect: 'all', fontSize: '1.1rem', color: 'var(--text)' }}>{chavePix}</div>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(chavePix);
                      alert('Chave PIX copiada para a área de transferência!');
                    }}
                    style={{
                      background: 'var(--text)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginTop: '0.5rem',
                      transition: 'opacity 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.opacity = '0.8'}
                    onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                    Copiar Chave PIX
                  </button>
                </div>

                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center', margin: '1.5rem 0', color: 'var(--primary)' }}>
                  Valor: R$ {parseFloat(valorDoacao).toFixed(2)}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button className={styles.primaryButton} onClick={handleConfirmPix}>
                    Já realizei o pagamento
                  </button>
                  <button 
                    className={styles.primaryButton} 
                    style={{ backgroundColor: 'transparent', color: 'var(--text)', border: '1px solid var(--border)' }}
                    onClick={() => setShowPixInfo(false)}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}
            
          </div>
        </section>

        {/* Painel Direito: Histórico */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Meu Histórico</h2>
          <div className={styles.card}>
            {meuHistorico.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>
                Nenhuma contribuição registrada.
              </p>
            ) : (
              <div className={styles.historyList}>
                {meuHistorico.map(h => (
                  <div key={h.id} className={styles.historyItem}>
                    <div className={styles.historyLeft}>
                      <span className={styles.historyTitle}>{h.campanhaTitulo}</span>
                      <span className={styles.historyDate}>
                        {new Date(h.data).toLocaleDateString('pt-BR')} • {h.formaPagamento}
                      </span>
                    </div>
                    <div className={styles.historyRight}>
                      <span className={styles.historyValue}>
                        R$ {h.valor.toFixed(2)}
                      </span>
                      <span className={styles.historyStatus}>{h.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}
