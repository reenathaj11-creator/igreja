import styles from '../membros/novo/novo.module.css';
import { criarMembroPublico } from './actions';
import Link from 'next/link';
import Image from 'next/image';

export default function CadastrarPage() {
  return (
    <div className={styles.container} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className={styles.formCard} style={{ maxWidth: '800px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Image src="/logo_horizontal.png" alt="Igreja Batista Bereana" width={220} height={55} priority style={{ margin: '0 auto' }} />
          <h1 className={styles.title} style={{ marginTop: '1rem' }}>Cadastro de Membro</h1>
          <p className={styles.subtitle}>Preencha os dados abaixo para criar sua conta no sistema da igreja.</p>
        </div>

        <form className={styles.form} action={criarMembroPublico}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Dados Pessoais</h2>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Nome Completo *</label>
                <input type="text" name="nome" required className={styles.input} placeholder="Ex: João da Silva" />
              </div>
              
              <div className={styles.inputGroup}>
                <label className={styles.label}>E-mail *</label>
                <input type="email" name="email" required className={styles.input} placeholder="joao@email.com" />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Telefone (WhatsApp)</label>
                <input type="tel" name="telefone" className={styles.input} placeholder="(11) 99999-9999" />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Senha de Acesso *</label>
                <input type="password" name="senha" required className={styles.input} placeholder="Defina uma senha" />
              </div>
            </div>
          </div>
          
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Dados Eclesiásticos</h2>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>É batizado?</label>
                <select name="is_batizado" className={styles.select}>
                  <option value="nao">Não</option>
                  <option value="sim">Sim</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Data de Batismo (se houver)</label>
                <input type="date" name="data_batismo" className={styles.input} />
              </div>
            </div>
          </div>

          <div className={styles.formActions} style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Link href="/login" style={{ color: 'var(--primary)', textDecoration: 'underline', fontSize: '0.875rem' }}>
              Já tenho uma conta
            </Link>
            <button type="submit" className={styles.primaryButton}>Criar Minha Conta</button>
          </div>
        </form>
      </div>
    </div>
  );
}
