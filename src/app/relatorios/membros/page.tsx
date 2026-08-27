'use client';

import Link from 'next/link';
import styles from '../relatorios.module.css';

export default function RelatorioMembrosPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Relatório: Total de Membros</h1>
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
          <label className={styles.filterLabel}>Status</label>
          <select className={styles.filterInput}>
            <option>Todos</option>
            <option>Ativos</option>
            <option>Inativos</option>
          </select>
        </div>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Faixa Etária</label>
          <select className={styles.filterInput}>
            <option>Todas</option>
            <option>18-25</option>
            <option>26-40</option>
            <option>41-60</option>
            <option>60+</option>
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
                <th>Nome</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th>Status</th>
                <th>Data de Entrada</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>João da Silva</td>
                <td>joao@exemplo.com</td>
                <td>(11) 99999-9999</td>
                <td>Ativo</td>
                <td>15/03/2020</td>
              </tr>
              <tr>
                <td>Maria Oliveira</td>
                <td>maria@exemplo.com</td>
                <td>(11) 98888-8888</td>
                <td>Ativo</td>
                <td>10/01/2021</td>
              </tr>
              <tr>
                <td>Pedro Santos</td>
                <td>pedro@exemplo.com</td>
                <td>(11) 97777-7777</td>
                <td>Inativo</td>
                <td>05/06/2019</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
