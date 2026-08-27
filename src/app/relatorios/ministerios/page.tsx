'use client';

import Link from 'next/link';
import styles from '../relatorios.module.css';

export default function RelatorioMinisteriosPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatório: Participação em Ministérios</h1>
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
          <label className={styles.filterLabel}>Ministério</label>
          <select className={styles.filterInput}>
            <option>Todos</option>
            <option>Louvor</option>
            <option>Infantil</option>
            <option>Jovens</option>
            <option>Mulheres</option>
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
                <th>Ministério</th>
                <th>Líder</th>
                <th>Total de Participantes</th>
                <th>Reuniões no Mês</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Louvor</td>
                <td>Davi Silva</td>
                <td>18</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Infantil</td>
                <td>Prof. Marta</td>
                <td>12</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Jovens</td>
                <td>Tiago e Sara</td>
                <td>35</td>
                <td>2</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
