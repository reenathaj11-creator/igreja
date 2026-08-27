'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import styles from './ebd.module.css';

export default function EbdDashboardPage() {
  const { role } = useAuth();
  
  const [recados, setRecados] = useState<any[]>([]);
  const supabase = createClient();
  
  useEffect(() => {
    async function fetchRecados() {
      const { data, error } = await supabase
        .from('ebd_recados')
        .select('*')
        .order('data', { ascending: false });
        
      if (!error && data) {
        setRecados(data);
      }
    }
    fetchRecados();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Escola Bíblica Dominical</h1>
          <p className={styles.subtitle}>Mural de recados e materiais de estudo.</p>
        </div>
        
        {role === 'admin' && (
          <div className={styles.buttonGroup}>
            <Link href="/ebd/frequencia" className={styles.secondaryButton}>
              Frequência
            </Link>
            <Link href="/ebd/alunos" className={styles.secondaryButton}>
              Alunos
            </Link>
          </div>
        )}
      </header>

      <div className={styles.grid}>
        {/* Mural de Comunicação */}
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <h2 className={styles.sectionTitle} style={{ borderBottom: 'none', marginBottom: 0, paddingBottom: 0 }}>Mural de Comunicação</h2>
            {role === 'admin' && (
              <button className={styles.primaryButton} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                + Postar
              </button>
            )}
          </div>
          
          <div className={styles.list}>
            {recados.map(recado => (
              <div key={recado.id} className={styles.card} style={{ marginBottom: 0 }}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.cardTitle}>{recado.titulo}</h3>
                  <span className={styles.cardDate}>{new Date(recado.data).toLocaleDateString('pt-BR')}</span>
                </div>
                <p className={styles.cardBody}>{recado.mensagem}</p>
                <div className={styles.author}>Enviado por {recado.autor}</div>
              </div>
            ))}
            {recados.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                Nenhum recado postado.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
