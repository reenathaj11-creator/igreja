import styles from './novo.module.css';
import { criarMembro } from '../actions';
import Link from 'next/link';

export default function NovoMembroPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Cadastrar Membro</h1>
          <p className={styles.subtitle}>Preencha os dados abaixo para registrar um novo membro ou visitante.</p>
        </div>
      </header>

      <div className={styles.formCard}>
        <form className={styles.form} action={criarMembro}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Dados Pessoais</h2>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Nome Completo *</label>
                <input type="text" name="nome" required className={styles.input} placeholder="Ex: João da Silva" />
              </div>
              
              <div className={styles.inputGroup}>
                <label className={styles.label}>Data de Nascimento</label>
                <input type="date" name="data_nascimento" className={styles.input} />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>E-mail</label>
                <input type="email" name="email" className={styles.input} placeholder="joao@email.com" />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Telefone (WhatsApp)</label>
                <input type="tel" name="telefone" className={styles.input} placeholder="(11) 99999-9999" />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Senha de Acesso</label>
                <input type="password" name="senha" className={styles.input} placeholder="Defina uma senha" required />
              </div>
            </div>
          </div>
          
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Endereço (Em breve)</h2>
            <div className={styles.grid}>
              <div className={styles.inputGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={styles.label}>Rua / Logradouro</label>
                <input type="text" name="rua" className={styles.input} placeholder="Ex: Rua das Flores" />
              </div>
              
              <div className={styles.inputGroup}>
                <label className={styles.label}>Número</label>
                <input type="text" name="numero" className={styles.input} placeholder="Ex: 123" />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Bairro</label>
                <input type="text" name="bairro" className={styles.input} placeholder="Ex: Centro" />
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Estado</label>
                <select name="estado" className={styles.select}>
                  <option value="">Selecione...</option>
                  <option value="AC">Acre</option>
                  <option value="AL">Alagoas</option>
                  <option value="AP">Amapá</option>
                  <option value="AM">Amazonas</option>
                  <option value="BA">Bahia</option>
                  <option value="CE">Ceará</option>
                  <option value="DF">Distrito Federal</option>
                  <option value="ES">Espírito Santo</option>
                  <option value="GO">Goiás</option>
                  <option value="MA">Maranhão</option>
                  <option value="MT">Mato Grosso</option>
                  <option value="MS">Mato Grosso do Sul</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="PA">Pará</option>
                  <option value="PB">Paraíba</option>
                  <option value="PR">Paraná</option>
                  <option value="PE">Pernambuco</option>
                  <option value="PI">Piauí</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="RN">Rio Grande do Norte</option>
                  <option value="RS">Rio Grande do Sul</option>
                  <option value="RO">Rondônia</option>
                  <option value="RR">Roraima</option>
                  <option value="SC">Santa Catarina</option>
                  <option value="SP">São Paulo</option>
                  <option value="SE">Sergipe</option>
                  <option value="TO">Tocantins</option>
                </select>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Dados Eclesiásticos</h2>
            <div className={styles.grid}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Status / Perfil</label>
                <select name="cargo" className={styles.select}>
                  <option value="membro">Membro</option>
                  <option value="lider">Líder</option>
                  <option value="pastor">Pastor</option>
                  <option value="administrador">Administrador</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Ministério de Atuação</label>
                <select name="ministerio" className={styles.select}>
                  <option value="">Nenhum</option>
                  <option value="Louvor">Louvor</option>
                  <option value="Jovens">Jovens</option>
                  <option value="Mulheres">Mulheres</option>
                  <option value="Infantil">Infantil</option>
                  <option value="Diaconato">Diaconato</option>
                  <option value="Mídia">Mídia e Sonoplastia</option>
                </select>
              </div>

              <div className={styles.inputGroup}>
                <label className={styles.label}>Data de Entrada</label>
                <input type="date" name="data_admissao" className={styles.input} />
              </div>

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

          <div className={styles.formActions}>
            <Link href="/membros" className={styles.secondaryButton}>Cancelar</Link>
            <button type="submit" className={styles.primaryButton}>Salvar Cadastro</button>
          </div>
        </form>
      </div>
    </div>
  );
}
