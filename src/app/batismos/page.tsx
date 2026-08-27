'use client';

import styles from './batismos.module.css';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function BatismosPage() {
  const { role } = useAuth();
  
  const eventosBatismo = [
    {
      id: 1,
      data: '2026-10-15',
      nomeEvento: 'Batismo nas Águas - Primavera',
      pastor: 'Pr. Marcos',
      candidatos: 12,
      status: 'Agendado'
    },
    {
      id: 2,
      data: '2026-04-12',
      nomeEvento: 'Batismo de Páscoa',
      pastor: 'Pr. Marcos',
      candidatos: 25,
      status: 'Realizado'
    }
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Batismos</h1>
          <p className={styles.subtitle}>Gerencie os eventos de batismo e as listas de candidatos.</p>
        </div>
        {role === 'admin' && (
          <Link href="/batismos/novo" className={styles.primaryButton} style={{ textDecoration: 'none' }}>
            + Novo Evento de Batismo
          </Link>
        )}
      </header>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Data</th>
              <th>Evento</th>
              <th>Pastor Responsável</th>
              <th>Candidatos Inscritos</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {eventosBatismo.map((evento) => (
              <tr key={evento.id}>
                <td>{new Date(evento.data).toLocaleDateString('pt-BR')}</td>
                <td style={{ fontWeight: 600 }}>{evento.nomeEvento}</td>
                <td>{evento.pastor}</td>
                <td>{evento.candidatos} pessoas</td>
                <td>
                  <span className={`${styles.badge} ${evento.status === 'Agendado' ? styles.badgePending : ''}`}>
                    {evento.status}
                  </span>
                </td>
                <td>
                  <Link href={`/batismos/${evento.id}`} style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>
                    Ver Lista
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
