'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import styles from './noticias.module.css';

export default function Mural() {
  const { role } = useAuth();
  const [avisos, setAvisos] = useState<any[]>([]);
  const supabase = createClient();
  
  useEffect(() => {
    async function fetchAvisos() {
      const { data, error } = await supabase
        .from('avisos')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (!error && data) {
        setAvisos(data);
      }
    }
    fetchAvisos();
  }, []);
  
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Notícias</h1>
          <p className={styles.subtitle}>Comunicações e eventos da igreja</p>
        </div>
        {role === 'admin' && (
          <Link href="/noticias/novo" className={styles.primaryButton}>
            + Novo Aviso
          </Link>
        )}
      </header>

      <div className={styles.feed}>
        {avisos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            Nenhum aviso no momento.
          </div>
        ) : (
          avisos.map(aviso => (
            <div key={aviso.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={`${styles.badge} ${styles[aviso.tipo.toLowerCase()] || styles.aviso}`}>
                  {aviso.tipo}
                </span>
                <span className={styles.date}>{aviso.data}</span>
              </div>
              <h2 className={styles.cardTitle}>{aviso.titulo}</h2>
              <p className={styles.cardDescription}>{aviso.descricao}</p>
            </div>
          ))
        )}
      </div>

      {/* Instagram Section (Faixa Central) */}
      <section className={styles.instaSection}>
        <div className={styles.instaHeader}>
          <div className={styles.instaBadge}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            @ibbereana
          </div>
          <h2 className={styles.instaTitle}>Últimas Notícias</h2>
          <p className={styles.instaSubtitle}>Acompanhe nosso Instagram e fique por dentro de tudo.</p>
        </div>

        <div className={styles.instaWidgetContainer}>
          <div className={styles.instaGrid}>
            {[
              "/insta-1.jpg",
              "/insta-2.jpg",
              "/insta-3.jpg",
              "/insta-4.jpg"
            ].map((imgUrl, i) => (
              <a 
                key={i} 
                href="https://www.instagram.com/ibbereana/" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.instaPost}
              >
                <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                  <img 
                    src={imgUrl} 
                    alt="Post do Instagram Bereana" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} 
                    onError={(e) => e.currentTarget.style.display = 'none'}
                  />
                  <span>Foto {i + 1}</span>
                </div>
                <div className={styles.instaOverlay}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
