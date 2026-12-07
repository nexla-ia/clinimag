-- ==============================================================
-- Liberar tela específica pra um usuário (operador)
--
-- users.extra_screens = lista de telas que, além das de operador, aquele
-- usuário pode abrir (ex.: {crm,financeiro}). Admin ignora (vê tudo).
-- Chaves válidas: crm, financeiro, catalogo, metricas.
--
-- A tabela users tem GRANT por coluna (20260828_lock_users_sensitive_columns),
-- então a coluna nova precisa de GRANT de SELECT e UPDATE explícito.
--
-- Seguro rodar mais de uma vez. Cole no SQL Editor (produção sbzwtnxx).
-- ==============================================================

ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS extra_screens text[] NOT NULL DEFAULT '{}';

GRANT SELECT (extra_screens) ON public.users TO anon, authenticated;
GRANT UPDATE (extra_screens) ON public.users TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
