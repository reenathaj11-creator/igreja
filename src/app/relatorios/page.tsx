import Link from 'next/link';
import styles from './relatorios.module.css';

export default function RelatoriosPage() {
  const reports = [
    {
      id: 'membros',
      title: 'Total de Membros',
      description: 'Relatório completo de membros ativos e inativos.',
      path: '/relatorios/membros',
      icon: '👥'
    },
    {
      id: 'visitantes',
      title: 'Visitantes por Período',
      description: 'Acompanhamento de visitantes que passaram pela igreja.',
      path: '/relatorios/visitantes',
      icon: '👋'
    },
    {
      id: 'batismos',
      title: 'Batismos',
      description: 'Histórico e registro de batismos realizados.',
      path: '/relatorios/batismos',
      icon: '💧'
    },
    {
      id: 'frequencia',
      title: 'Frequência nos Cultos',
      description: 'Estatísticas de participação nos cultos e eventos.',
      path: '/relatorios/frequencia',
      icon: '📊'
    },
    {
      id: 'ministerios',
      title: 'Participação em Ministérios',
      description: 'Membros engajados em cada ministério da igreja.',
      path: '/relatorios/ministerios',
      icon: '🎸'
    },
    {
      id: 'oracao',
      title: 'Pedidos de Oração',
      description: 'Relação de pedidos de oração por período e status.',
      path: '/relatorios/oracao',
      icon: '🙏'
    }
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatórios</h1>
          <p className={styles.subtitle}>Acesse relatórios gerenciais e estatísticas da igreja.</p>
        </div>
      </header>

      <div className={styles.grid}>
        {reports.map((report) => (
          <div key={report.id} className={styles.card}>
            <h2 className={styles.cardTitle}>
              <span style={{ fontSize: '1.5rem' }}>{report.icon}</span>
              {report.title}
            </h2>
            <p className={styles.cardDescription}>{report.description}</p>
            <div className={styles.cardActions}>
              <Link href={report.path} className={`${styles.button} ${styles.primaryButton}`}>
                Gerar Relatório
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
