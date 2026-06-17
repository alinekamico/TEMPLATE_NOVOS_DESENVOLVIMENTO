# ============================================================
# Makefile — KAMI CO. Template Base
# Use: make <comando>
# ============================================================

.PHONY: help install dev backend frontend seed-fake security-check

help:
	@echo ""
	@echo "  Comandos disponíveis:"
	@echo ""
	@echo "  make install         Instala todas as dependências (backend + frontend)"
	@echo "  make dev             Inicia backend e frontend juntos"
	@echo "  make backend         Inicia apenas o backend (FastAPI na porta 8000)"
	@echo "  make frontend        Inicia apenas o frontend (Next.js na porta 3000)"
	@echo "  make seed-fake       Carrega dados fictícios no banco local"
	@echo "  make security-check  Verifica segurança antes do push"
	@echo ""

install:
	@echo "[1/2] Instalando dependências do backend..."
	cd backend && pip install -r requirements.txt
	@echo "[2/2] Instalando dependências do frontend..."
	cd frontend && npm install
	@echo "Instalação concluída!"

backend:
	@echo "Iniciando backend em http://localhost:8000 ..."
	@echo "Documentação da API: http://localhost:8000/docs"
	cd backend && uvicorn main:app --reload --host 0.0.0.0 --port 8000

frontend:
	@echo "Iniciando frontend em http://localhost:3000 ..."
	cd frontend && npm run dev

dev:
	@echo "Iniciando backend e frontend..."
	@echo "Backend : http://localhost:8000"
	@echo "Frontend: http://localhost:3000"
	start cmd /k "cd backend && uvicorn main:app --reload --host 0.0.0.0 --port 8000"
	cd frontend && npm run dev

seed-fake:
	@echo "Carregando dados fictícios no banco local..."
	@echo "ATENÇÃO: isso apaga os dados atuais do banco de desenvolvimento."
	mysql -u root -p < database/seed_fake.sql
	@echo "Dados fictícios carregados!"

security-check:
	@echo "Verificando segurança do código..."
	python backend/scripts/security_check.py
