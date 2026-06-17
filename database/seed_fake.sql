-- ============================================================
-- DADOS FICTÍCIOS PARA DESENVOLVIMENTO
-- Estes dados são inventados — não são dados reais de clientes.
-- Use apenas para testar o sistema na sua máquina.
-- NUNCA envie este arquivo ao GitHub com dados reais inseridos.
-- ============================================================

USE nome_do_banco;

-- Limpa os dados anteriores antes de recarregar
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE audit_logs;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- ADMIN DA TI — usuário fixo com acesso total
-- Senha: KamicoTI@2026!
-- NUNCA remova este usuário. Em produção, a TI troca a senha.
-- ============================================================
INSERT INTO users (name, email, department, hashed_password, role, is_active) VALUES
('TI KAMI CO.',      'ti@kamico.com.br',      'TI',          '$2b$12$92IXUNpkjO.ueWVvDJ6HhuDiHABRPNtIbOkYDiB3.3mPCGHmFiMSS', 'ADMIN',     TRUE);

-- ============================================================
-- Usuários de teste (colaboradores fictícios)
-- Senha de todos: Kamico@2026
-- ============================================================
INSERT INTO users (name, email, department, hashed_password, role, is_active) VALUES
('Maria Financeiro', 'maria@kamico.com.br',   'Financeiro',  '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMUHHSqNMjcHwVSvSt2X8jBsle', 'USER',      TRUE),
('João Comercial',   'joao@kamico.com.br',    'Comercial',   '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMUHHSqNMjcHwVSvSt2X8jBsle', 'USER',      TRUE),
('Ana RH',           'ana@kamico.com.br',     'RH',          '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMUHHSqNMjcHwVSvSt2X8jBsle', 'READ_ONLY', TRUE),
('Carlos Operações', 'carlos@kamico.com.br',  'Operações',   '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMUHHSqNMjcHwVSvSt2X8jBsle', 'USER',      TRUE);

-- ============================================================
-- ADICIONE SEUS DADOS FICTÍCIOS DE NEGÓCIO ABAIXO
-- Use dados inventados que representem o formato real.
-- Exemplo para uma tabela de clientes:
--
-- INSERT INTO clientes (nome) VALUES
-- ('Empresa Teste LTDA'),
-- ('Comercial Fictícia S/A'),
-- ('Distribuidora Exemplo ME');
-- ============================================================

SELECT 'Dados fictícios carregados com sucesso!' AS status;
SELECT CONCAT('Usuários criados: ', COUNT(*)) AS usuarios FROM users;
