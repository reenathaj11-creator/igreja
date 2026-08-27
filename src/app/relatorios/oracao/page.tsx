'use client';

import Link from 'next/link';
import styles from '../relatorios.module.css';

export default function RelatorioOracaoPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatório: Pedidos de Oração</h1>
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
          <label className={styles.filterLabel}>Período</label>
          <select className={styles.filterInput}>
            <option>Últimos 7 dias</option>
            <option>Últimos 30 dias</option>
            <option>Este Mês</option>
            <option>Todos</option>
          </select>
        </div>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Status</label>
          <select className={styles.filterInput}>
            <option>Todos</option>
            <option>Em oração</option>
            <option>Respondido</option>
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
                <th>Solicitante</th>
                <th>Motivo/Pedido</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>10/08/2026</td>
                <td>Irmã Zilda</td>
                <td>Saúde do neto (internado)</td>
                <td>Em oração</td>
              </tr>
              <tr>
                <td>11/08/2026</td>
                <td>Carlos Eduardo</td>
                <td>Entrevista de emprego</td>
                <td>Respondido</td>
              </tr>
              <tr>
                <td>14/08/2026</td>
                <td>Família Souza</td>
                <td>Viagem missionária</td>
                <td>Em oração</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
