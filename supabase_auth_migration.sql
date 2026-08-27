-- ==============================================
-- MIGRAÇÃO PARA SUPABASE AUTH E RLS SEGURO
-- ==============================================

-- 1. Habilitando RLS para todas as tabelas (caso ainda não esteja)
ALTER TABLE membros ENABLE ROW LEVEL SECURITY;
ALTER TABLE agenda_eventos ENABLE ROW LEVEL SECURITY;
ALTER TABLE avisos ENABLE ROW LEVEL SECURITY;
ALTER TABLE ebd_alunos ENABLE ROW LEVEL SECURITY;
ALTER TABLE ebd_recados ENABLE ROW LEVEL SECURITY;
ALTER TABLE ebd_materiais ENABLE ROW LEVEL SECURITY;
ALTER TABLE escalas ENABLE ROW LEVEL SECURITY;
ALTER TABLE escala_membros ENABLE ROW LEVEL SECURITY;
ALTER TABLE financas_campanhas ENABLE ROW LEVEL SECURITY;
ALTER TABLE financas_transacoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos_oracao ENABLE ROW LEVEL SECURITY;
ALTER TABLE pedidos_respostas ENABLE ROW LEVEL SECURITY;

-- 2. Limpar políticas antigas (se existirem)
-- (Isso garante que políticas inseguras anteriores sejam removidas)
do $$ declare
    r record;
begin
    for r in (select policyname, tablename from pg_policies where schemaname = 'public') loop
        execute format('drop policy if exists %I on %I', r.policyname, r.tablename);
    end loop;
end $$;

-- 3. Criar Políticas Seguras (Apenas Usuários Autenticados)

-- Tabela: membros
-- Todos os autenticados podem ver os membros, mas só podem editar o próprio perfil
CREATE POLICY "Membros podem ver todos os membros" ON membros FOR SELECT TO authenticated USING (true);
CREATE POLICY "Membros podem atualizar próprio perfil" ON membros FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
-- Permite que o cadastro inicial pelo servidor insira um membro autenticado
CREATE POLICY "Permitir inserção durante o cadastro" ON membros FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- Para todas as outras tabelas do sistema, por padrão, vamos permitir que usuários logados leiam e escrevam
-- (Em um sistema maior, você restringiria UPDATE/DELETE para cargos específicos como 'admin' ou 'pastor')

-- Agenda e Eventos
CREATE POLICY "Acesso autenticado a agenda_eventos" ON agenda_eventos FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Avisos
CREATE POLICY "Acesso autenticado a avisos" ON avisos FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- EBD
CREATE POLICY "Acesso autenticado a ebd_alunos" ON ebd_alunos FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Acesso autenticado a ebd_recados" ON ebd_recados FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Acesso autenticado a ebd_materiais" ON ebd_materiais FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Escalas
CREATE POLICY "Acesso autenticado a escalas" ON escalas FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Acesso autenticado a escala_membros" ON escala_membros FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Finanças
CREATE POLICY "Acesso autenticado a financas_campanhas" ON financas_campanhas FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Acesso autenticado a financas_transacoes" ON financas_transacoes FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Pedidos de Oração
CREATE POLICY "Acesso autenticado a pedidos_oracao" ON pedidos_oracao FOR ALL TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Acesso autenticado a pedidos_respostas" ON pedidos_respostas FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 4. Opcional: Remover a coluna 'senha' da tabela 'membros' já que o Supabase Auth gerencia isso agora
ALTER TABLE membros DROP COLUMN IF EXISTS senha;
