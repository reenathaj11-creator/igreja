'use client';

import Link from 'next/link';
import styles from '../relatorios.module.css';

export default function RelatorioBatismosPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatório: Batismos</h1>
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
          <label className={styles.filterLabel}>Ano</label>
          <select className={styles.filterInput}>
            <option>2026</option>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
          </select>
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
                <th>Data do Batismo</th>
                <th>Nome do Batizado</th>
                <th>Pastor Responsável</th>
                <th>Local</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>12/04/2026</td>
                <td>Roberto Carlos</td>
                <td>Pr. Marcos</td>
                <td>Templo Principal</td>
              </tr>
              <tr>
                <td>12/04/2026</td>
                <td>Julia Ferreira</td>
                <td>Pr. Marcos</td>
                <td>Templo Principal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
