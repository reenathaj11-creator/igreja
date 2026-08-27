import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 'calc(100vh - 70px)',
      padding: '2rem',
      textAlign: 'center',
      backgroundColor: 'var(--background)'
    }}>
      <h1 style={{ fontSize: '6rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem' }}>404</h1>
      <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)', marginBottom: '1rem' }}>
        Página não encontrada
      </h2>
      <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '500px' }}>
        Desculpe, a página que você está procurando não existe ou foi movida.
      </p>
      <Link href="/" style={{
        backgroundColor: 'var(--primary)',
        color: 'white',
        padding: '0.75rem 1.5rem',
        borderRadius: '8px',
        fontWeight: 600,
        textDecoration: 'none',
        transition: 'background-color 0.2s'
      }}>
        Voltar para o Início
      </Link>
    </div>
  );
}
