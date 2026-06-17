"""
Script de verificação de segurança — KAMI CO.
Executado pela TI antes de cada deploy. Verifica:
  1. Credenciais ou senhas expostas no código
  2. Arquivo .env não está no repositório
  3. Vulnerabilidades comuns em Python (via Bandit)
  4. SQL Injection potencial em queries
"""

import os
import re
import sys
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ISSUES = []
WARNINGS = []


def check(condition: bool, message: str, is_critical: bool = True):
    if not condition:
        if is_critical:
            ISSUES.append(f"  PROBLEMA: {message}")
        else:
            WARNINGS.append(f"  ATENÇÃO : {message}")


# ── 1. Verifica se o .env está sendo rastreado pelo Git ──────────────────────
def check_env_not_tracked():
    result = subprocess.run(["git", "ls-files", ".env"], capture_output=True, text=True, cwd=ROOT)
    check(result.stdout.strip() == "", ".env está sendo rastreado pelo Git! Remova com: git rm --cached .env")

    gitignore = ROOT / ".gitignore"
    if gitignore.exists():
        check(".env" in gitignore.read_text(), ".env não está no .gitignore")
    else:
        check(False, ".gitignore não encontrado na raiz do projeto")


# ── 2. Procura credenciais hardcoded no código ──────────────────────────────
CREDENTIAL_PATTERNS = [
    (r'(?i)(password|senha|secret|api_key|apikey|token)\s*=\s*["\'][^"\']{6,}["\']', "possível credencial hardcoded"),
    (r'(?i)mysql\+pymysql://[^@]+:[^@]+@', "URL de banco com senha no código"),
    (r'(?i)Bearer\s+[A-Za-z0-9\-._~+/]+=*', "token JWT hardcoded"),
    (r'(?i)sk-[A-Za-z0-9]{20,}', "possível API key (formato OpenAI/Anthropic)"),
]

EXCLUDE_FILES = {".env", ".env.example", "seed_fake.sql", "seed_fake.py", "security_check.py"}
EXCLUDE_DIRS = {".git", "node_modules", "__pycache__", ".next", "venv", ".venv"}


def check_credentials():
    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue
        if path.name in EXCLUDE_FILES:
            continue
        if any(part in EXCLUDE_DIRS for part in path.parts):
            continue
        if path.suffix not in {".py", ".ts", ".tsx", ".js", ".jsx", ".env", ".yaml", ".yml", ".toml"}:
            continue

        try:
            content = path.read_text(encoding="utf-8", errors="ignore")
        except Exception:
            continue

        for pattern, desc in CREDENTIAL_PATTERNS:
            matches = re.findall(pattern, content)
            if matches:
                rel = path.relative_to(ROOT)
                check(False, f"{desc} em {rel}")


# ── 3. Bandit — verificação de vulnerabilidades Python ──────────────────────
def check_bandit():
    backend = ROOT / "backend"
    if not backend.exists():
        return
    result = subprocess.run(
        ["python", "-m", "bandit", "-r", str(backend), "-ll", "-q", "--format", "txt"],
        capture_output=True, text=True
    )
    if result.returncode != 0 and result.stdout.strip():
        lines = [l for l in result.stdout.splitlines() if l.strip() and not l.startswith("Run")]
        for line in lines[:10]:
            WARNINGS.append(f"  Bandit : {line.strip()}")


# ── 4. Verifica queries com concatenação de strings (SQL Injection) ──────────
def check_sql_injection():
    backend = ROOT / "backend"
    if not backend.exists():
        return
    pattern = re.compile(r'execute\s*\(\s*[f"\'].*\+', re.IGNORECASE)
    for path in backend.rglob("*.py"):
        if any(part in EXCLUDE_DIRS for part in path.parts):
            continue
        try:
            content = path.read_text(encoding="utf-8", errors="ignore")
            if pattern.search(content):
                rel = path.relative_to(ROOT)
                check(False, f"possível SQL Injection (concatenação em execute) em {rel}", is_critical=True)
        except Exception:
            continue


# ── Relatório ────────────────────────────────────────────────────────────────
def main():
    print("\n" + "=" * 60)
    print("  VERIFICAÇÃO DE SEGURANÇA — KAMI CO.")
    print("=" * 60)

    print("\n[1/4] Verificando arquivo .env...")
    check_env_not_tracked()

    print("[2/4] Verificando credenciais no código...")
    check_credentials()

    print("[3/4] Verificando vulnerabilidades Python (Bandit)...")
    check_bandit()

    print("[4/4] Verificando SQL Injection...")
    check_sql_injection()

    print("\n" + "-" * 60)

    if not ISSUES and not WARNINGS:
        print("  RESULTADO: Nenhum problema encontrado.")
        print("  O código está pronto para o push no GitHub.")
        print("-" * 60 + "\n")
        sys.exit(0)

    if WARNINGS:
        print(f"  AVISOS ({len(WARNINGS)}) — revise antes do push:")
        for w in WARNINGS:
            print(w)

    if ISSUES:
        print(f"\n  PROBLEMAS CRÍTICOS ({len(ISSUES)}) — CORRIJA ANTES DO PUSH:")
        for issue in ISSUES:
            print(issue)
        print("\n  Não faça push até corrigir os problemas acima.")
        print("-" * 60 + "\n")
        sys.exit(1)

    print("-" * 60 + "\n")
    sys.exit(0)


if __name__ == "__main__":
    main()
