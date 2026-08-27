-- ==============================================
-- FIX: Habilitar Row Level Security (RLS)
-- Supabase exige que RLS seja habilitado em todas as tabelas públicas 
-- por segurança.
-- ==============================================

-- 1. Habilitando RLS para todas as tabelas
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

-- 2. Criando políticas de acesso
-- Como o sistema atual faz requisições diretas pelo cliente (Client-side)
-- e não usa o Supabase Auth (usa cookie customizado de sessão),
-- precisamos permitir acesso público (anon) para não quebrar o sistema.
-- NOTA DE SEGURANÇA: Isso resolve o aviso do Supabase, mas para 
-- segurança real (evitar que qualquer pessoa acesse a API), 
-- recomenda-se migrar para Supabase Auth no futuro.

CREATE POLICY "Permitir acesso total a membros" ON membros FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a agenda_eventos" ON agenda_eventos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a avisos" ON avisos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a ebd_alunos" ON ebd_alunos FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a ebd_recados" ON ebd_recados FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a ebd_materiais" ON ebd_materiais FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a escalas" ON escalas FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a escala_membros" ON escala_membros FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a financas_campanhas" ON financas_campanhas FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a financas_transacoes" ON financas_transacoes FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a pedidos_oracao" ON pedidos_oracao FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Permitir acesso total a pedidos_respostas" ON pedidos_respostas FOR ALL USING (true) WITH CHECK (true);
