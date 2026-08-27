'use client';

import styles from '../login/login.module.css';
import Image from 'next/image';
import Link from 'next/link';

export default function InicioPublico() {
  return (
    <div className={styles.pageWrapper}>
      {/* Header Estilo AMASA */}
      <header className={styles.header}>
        <div className={styles.headerContainer}>
          <div className={styles.logoContainer}>
            <Image src="/logo_horizontal.png" alt="Igreja Batista Bereana" width={220} height={55} className={styles.headerLogo} priority />
          </div>
          <div className={styles.headerButtons}>
            <Link href="/cadastrar" className={styles.btnOutline}>Cadastrar</Link>
            <Link href="/login" className={styles.btnSolid}>Entrar</Link>
          </div>
        </div>
      </header>

      {/* Faixa / Banner Central */}
      <section className={styles.bannerSection}>
        <img src="/banner.png" alt="Igreja Batista Bereana Banner" className={styles.bannerImage} />
      </section>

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

      {/* Footer */}
      <footer className={styles.footer}>
        <Image src="/logo_simbolo_transparente.png" alt="Igreja Batista Bereana" width={60} height={60} style={{ objectFit: 'contain', opacity: 0.7 }} />
        <p style={{ marginTop: '0.5rem' }}>Igreja Batista Bereana - Transformando vidas e famílias.</p>
        <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.5 }}>
          © {new Date().getFullYear()} - Criado e desenvolvido por <a href="https://www.fscode.com.br" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>www.fscode.com.br</a>
        </p>
      </footer>
    </div>
  );
}
