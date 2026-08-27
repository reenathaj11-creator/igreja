'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import styles from './pedidos.module.css';

export default function PedidosOracaoPage() {
  const { role, userName } = useAuth();
  const [activeTab, setActiveTab] = useState<'publico' | 'privado'>('publico');
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
  
  const supabase = createClient();

  useEffect(() => {
    fetchPedidos();
  }, []);

  async function fetchPedidos() {
    const { data, error } = await supabase
      .from('pedidos_oracao')
      .select(`
        *,
        replies:pedidos_respostas(*)
      `)
      .order('created_at', { ascending: false });
      
    if (!error && data) {
      setPedidos(data);
    }
  }

  const handleReplySubmit = async (pedidoId: string) => {
    const text = replyTexts[pedidoId];
    if (!text || text.trim() === '') return;

    // Optimistic update
    const newReply = {
      id: Date.now().toString(),
      pedido_id: pedidoId,
      author_name: userName,
      content: text,
      created_at: new Date().toISOString()
    };

    setPedidos(prev => prev.map(pedido => {
      if (pedido.id === pedidoId) {
        return {
          ...pedido,
          replies: [...(pedido.replies || []), newReply]
        };
      }
      return pedido;
    }));

    setReplyTexts(prev => ({ ...prev, [pedidoId]: '' }));

    // DB update
    await supabase.from('pedidos_respostas').insert([
      {
        pedido_id: pedidoId,
        author_name: userName,
        content: text
      }
    ]);
    
    alert(`Notificação enviada para o autor do pedido!`);
  };

  const filteredPedidos = pedidos.filter(pedido => {
    if (activeTab === 'publico') {
      return pedido.type === 'publico';
    } else {
      // Regra para pedidos privados: Apenas Pastor/Líder ou o próprio autor
      return pedido.type === 'privado' && (role === 'pastor' || pedido.author_name === userName);
    }
  });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Pedidos de Oração</h1>
          <p className={styles.subtitle}>Compartilhe suas necessidades e ore pelos irmãos.</p>
        </div>
        <Link href="/pedidos-oracao/novo" className={styles.primaryButton}>
          + Novo Pedido
        </Link>
      </header>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'publico' ? styles.active : ''}`}
          onClick={() => setActiveTab('publico')}
        >
          Pedidos Públicos
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'privado' ? styles.active : ''}`}
          onClick={() => setActiveTab('privado')}
        >
          Pedidos Privados
        </button>
      </div>

      <div className={styles.pedidosList}>
        {filteredPedidos.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Nenhum pedido de oração encontrado nesta categoria.</p>
          </div>
        ) : (
          filteredPedidos.map(pedido => (
            <div key={pedido.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.cardTitle}>{pedido.title}</h3>
                  <div className={styles.cardAuthor}>
                    Por {pedido.author_name} • {new Date(pedido.created_at).toLocaleDateString('pt-BR')}
                  </div>
                </div>
                <span className={`${styles.badge} ${styles[pedido.type]}`}>
                  {pedido.type}
                </span>
              </div>
              
              <div className={styles.cardBody}>
                {pedido.description}
              </div>

              <div className={styles.repliesSection}>
                <h4 className={styles.repliesTitle}>
                  Respostas ({pedido.replies?.length || 0})
                </h4>
                {pedido.replies?.map((reply: any) => (
                  <div key={reply.id} className={styles.reply}>
                    <div className={styles.replyAuthor}>{reply.author_name}</div>
                    <div className={styles.replyContent}>{reply.content}</div>
                  </div>
                ))}

                <div className={styles.replyForm}>
                  <input 
                    type="text" 
                    placeholder="Escreva uma palavra de encorajamento ou 'Estou orando por você'..." 
                    className={styles.replyInput}
                    value={replyTexts[pedido.id] || ''}
                    onChange={(e) => setReplyTexts({ ...replyTexts, [pedido.id]: e.target.value })}
                    onKeyDown={(e) => e.key === 'Enter' && handleReplySubmit(pedido.id)}
                  />
                  <button 
                    className={styles.replyButton}
                    onClick={() => handleReplySubmit(pedido.id)}
                  >
                    Enviar
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
