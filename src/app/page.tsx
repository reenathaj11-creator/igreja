'use client';

import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";

export default function Home() {
  const { userName } = useAuth();
  const [saldo, setSaldo] = useState<string>("0,00");
  const [doacoesConfirmadas, setDoacoesConfirmadas] = useState(0);

  useEffect(() => {
    async function fetchFinancas() {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { data, error } = await supabase
        .from('financas_transacoes')
        .select('*');

      if (!error && data) {
        const confirmadas = data.filter((t: any) => t.status === 'Confirmado');
        const receitas = confirmadas.filter((t: any) => t.tipo === 'Receita').reduce((acc: number, t: any) => acc + Number(t.valor), 0);
        const despesas = confirmadas.filter((t: any) => t.tipo === 'Despesa').reduce((acc: number, t: any) => acc + Number(t.valor), 0);
        
        setSaldo((receitas - despesas).toFixed(2).replace('.', ','));
        setDoacoesConfirmadas(confirmadas.filter((t: any) => t.tipo === 'Receita').length);
      }
    }
    
    fetchFinancas();
  }, []);

  // Split username to get just the first name for the greeting
  const firstName = userName.split(' ')[0];

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {/* Welcome Section */}
        <section className={styles.welcomeSection}>
          <div className={styles.welcomeGreeting}>
            OLÁ, {firstName.toUpperCase()} 👋
          </div>
          <h1 className={styles.welcomeTitle}>
            Bem-vindo à Igreja Batista <span>Bereana</span>
          </h1>
          <p className={styles.welcomeSubtitle}>
            Acompanhe as novidades e ajude a fortalecer nossa igreja.
          </p>

          <div className={styles.actions}>
            <Link href="/contribuicoes" className={styles.primaryButton}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              Doar via Pix
            </Link>
            <Link href="/noticias" className={styles.secondaryButton}>
              Ver notícias
            </Link>
          </div>
        </section>

        {/* Financial Cards */}
        <div className={styles.cardsContainer}>
          <div className={styles.financialCard}>
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2h0V5z"></path>
                <path d="M2 9v1c0 1.1.9 2 2 2h1"></path>
                <path d="M16 11h.01"></path>
              </svg>
            </div>
            <div className={styles.cardContent}>
              <span className={styles.cardLabel}>Saldo em Caixa</span>
              <span className={styles.cardValue}>R$ {saldo}</span>
              <span className={styles.cardSublabel}>Saldo atual</span>
            </div>
          </div>

          <div className={styles.financialCard}>
            <div className={styles.cardIcon}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
            </div>
            <div className={styles.cardContent}>
              <span className={styles.cardLabel}>Doações Recebidas</span>
              <span className={styles.cardValue}>{doacoesConfirmadas}</span>
              <span className={styles.cardSublabel}>Total de contribuições</span>
            </div>
          </div>
        </div>

        {/* Instagram Section */}
        <section className={styles.instaSection}>
          <div className={styles.instaHeader}>
            <div className={styles.instaTitleContainer}>
              <h2 className={styles.instaTitle}>Últimas notícias</h2>
              <p className={styles.instaSubtitle}>Fique por dentro do que acontece</p>
            </div>
            <a href="https://instagram.com/ibbereana" target="_blank" rel="noopener noreferrer" className={styles.viewAllLink}>
              Ver todas <span style={{ fontSize: '1.2rem' }}>→</span>
            </a>
          </div>

          <div className={styles.instaWidgetContainer}>
            <div className={styles.instaProfileHeader}>
              <div className={styles.instaProfileInfo}>
                <div className={styles.instaAvatar}>
                  <img src="/logo_simbolo_transparente.png" alt="Igreja Bereana" />
                </div>
                <div>
                  <div className={styles.instaProfileName}>Igreja Batista Bereana</div>
                  <div className={styles.instaProfileHandle}>@ibbereana</div>
                </div>
              </div>
              
              <div className={styles.instaStats}>
                <div className={styles.instaStat}>
                  <span className={styles.instaStatValue}>53</span>
                  <span className={styles.instaStatLabel}>Posts</span>
                </div>
                <div className={styles.instaStat}>
                  <span className={styles.instaStatValue}>591</span>
                  <span className={styles.instaStatLabel}>Followers</span>
                </div>
                <div className={styles.instaStat}>
                  <span className={styles.instaStatValue}>62</span>
                  <span className={styles.instaStatLabel}>Following</span>
                </div>
                <button className={styles.instaFollowBtn}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  Follow
                </button>
              </div>
            </div>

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
                      alt="Post do Instagram" 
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
      </main>
    </div>
  );
}
