'use client';

import Link from 'next/link';
import styles from '../relatorios.module.css';

export default function RelatorioVisitantesPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatório: Visitantes por Período</h1>
          <p className={styles.subtitle}>
            <Link href="/relatorios" style={{ color: 'var(--primary)', textDecoration: 'none' }}>
              &larr; Voltar para Relatórios
            </Link>
          </p>
        </div>
        <div className={styles.reportActions}>
          <button className={styles.actionButton} onClick={handlePrint}>
            🖨️ Imprimir
          </button>
          <button className={styles.actionButton}>
            📥 Baixar PDF
          </button>
          <button className={styles.actionButton}>
            📊 Baixar Excel
          </button>
        </div>
      </header>

      <div className={styles.filterSection}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Data Inicial</label>
          <input type="date" className={styles.filterInput} />
        </div>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Data Final</label>
          <input type="date" className={styles.filterInput} />
        </div>
        <div className={styles.filterGroup}>
          <button className={`${styles.button} ${styles.primaryButton}`} style={{ padding: '0.75rem 2rem' }}>
            Filtrar
          </button>
        </div>
      </div>

      <div className={styles.reportContainer}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Data da Visita</th>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Culto/Evento</th>
                <th>Primeira Vez?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>06/08/2026</td>
                <td>Ana Costa</td>
                <td>(11) 96666-6666</td>
                <td>Culto da Família</td>
                <td>Sim</td>
              </tr>
              <tr>
                <td>13/08/2026</td>
                <td>Lucas Martins</td>
                <td>(11) 95555-5555</td>
                <td>Culto de Jovens</td>
                <td>Não</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
