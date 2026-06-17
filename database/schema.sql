-- ============================================================
-- Schema base KAMI CO. — Template
-- Execute este arquivo para criar as tabelas no banco local.
-- Em produção, a TI aplica este schema no RDS.
-- ============================================================

CREATE DATABASE IF NOT EXISTS nome_do_banco CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nome_do_banco;

-- Tabela de usuários do sistema
CREATE TABLE IF NOT EXISTS users (
    id                    INT AUTO_INCREMENT PRIMARY KEY,
    name                  VARCHAR(100)  NOT NULL,
    email                 VARCHAR(150)  NOT NULL UNIQUE,
    department            VARCHAR(100),
    hashed_password       VARCHAR(255)  NOT NULL,
    role                  ENUM('ADMIN','USER','READ_ONLY') NOT NULL DEFAULT 'USER',
    is_active             BOOLEAN NOT NULL DEFAULT TRUE,
    password_reset_token  VARCHAR(255),
    password_reset_expires DATETIME,
    created_at            DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at            DATETIME ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Log de auditoria — registra todas as ações do sistema
CREATE TABLE IF NOT EXISTS audit_logs (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT,
    user_email  VARCHAR(150),
    action      VARCHAR(100) NOT NULL,
    resource    VARCHAR(100),
    detail      TEXT,
    ip_address  VARCHAR(45),
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
-- ADICIONE SUAS TABELAS DE NEGÓCIO ABAIXO DESTE COMENTÁRIO
-- Exemplo:
--
-- CREATE TABLE IF NOT EXISTS clientes (
--     id         INT AUTO_INCREMENT PRIMARY KEY,
--     nome       VARCHAR(100) NOT NULL,
--     created_at DATETIME DEFAULT CURRENT_TIMESTAMP
-- ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
-- ============================================================
