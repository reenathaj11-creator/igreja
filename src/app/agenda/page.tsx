'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import styles from './agenda.module.css';

export default function AgendaPage() {
  const { role } = useAuth();
  const [eventos, setEventos] = useState<any[]>([]);
  const supabase = createClient();
  
  useEffect(() => {
    async function fetchAgenda() {
      const { data, error } = await supabase
        .from('agenda_eventos')
        .select('*')
        .order('data', { ascending: true })
        .order('hora', { ascending: true });
        
      if (!error && data) {
        setEventos(data);
      }
    }
    fetchAgenda();
  }, []);
  
  // Helper to format date (handles 'YYYY-MM-DD')
  const getDayAndMonth = (dateString: string) => {
    if (!dateString) return { day: '', month: '' };
    
    // Creating date object handling timezone safely for YYYY-MM-DD
    const [year, monthNum, dayNum] = dateString.split('-');
    const date = new Date(parseInt(year), parseInt(monthNum) - 1, parseInt(dayNum));
    
    const day = date.getDate();
    const month = date.toLocaleString('pt-BR', { month: 'short' }).replace('.', '');
    return { day: day.toString().padStart(2, '0'), month };
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Agenda da Igreja</h1>
          <p className={styles.subtitle}>Confira os próximos cultos, eventos e programações.</p>
        </div>
        {role === 'admin' && (
          <Link href="/agenda/novo" className={styles.primaryButton}>
            + Novo Evento
          </Link>
        )}
      </header>

      <div className={styles.feed}>
        {eventos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            Nenhum evento agendado.
          </div>
        ) : (
          eventos.map(evento => {
            const { day, month } = getDayAndMonth(evento.data);
            return (
              <div key={evento.id} className={styles.card}>
                <div className={styles.dateBlock}>
                  <span className={styles.day}>{day}</span>
                  <span className={styles.month}>{month}</span>
                </div>
                
                <div className={styles.contentBlock}>
                  <div className={styles.cardHeader}>
                    <h2 className={styles.cardTitle}>{evento.titulo}</h2>
                    <span className={styles.badge}>{evento.tipo}</span>
                  </div>
                  
                  <div className={styles.cardDetails}>
                    <div className={styles.detailItem}>
                      🕒 {evento.hora.substring(0, 5)}
                    </div>
                    <div className={styles.detailItem}>
                      📍 {evento.local}
                    </div>
                  </div>
                  
                  <p className={styles.cardDescription}>{evento.descricao}</p>
                  
                  {evento.link_inscricao && (
                    <a href={evento.link_inscricao} target="_blank" rel="noreferrer" className={styles.actionLink}>
                      Realizar Inscrição →
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
