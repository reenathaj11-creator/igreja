'use client';

import Link from 'next/link';
import styles from '../relatorios.module.css';

export default function RelatorioFrequenciaPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatório: Frequência nos Cultos</h1>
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
          <label className={styles.filterLabel}>Mês</label>
          <input type="month" className={styles.filterInput} />
        </div>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Tipo de Culto</label>
          <select className={styles.filterInput}>
            <option>Todos</option>
            <option>Culto da Família</option>
            <option>Culto de Ensino</option>
            <option>Culto de Jovens</option>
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
                <th>Data</th>
                <th>Culto</th>
                <th>Membros Presentes</th>
                <th>Visitantes</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>06/08/2026</td>
                <td>Culto da Família</td>
                <td>120</td>
                <td>15</td>
                <td>135</td>
              </tr>
              <tr>
                <td>09/08/2026</td>
                <td>Culto de Ensino</td>
                <td>85</td>
                <td>2</td>
                <td>87</td>
              </tr>
              <tr>
                <td>13/08/2026</td>
                <td>Culto da Família</td>
                <td>130</td>
                <td>20</td>
                <td>150</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
