# 📰 A Voz do Bairro - Jornal Comunitário

Este projeto é uma aplicação multicontainer voltada à publicação e consulta de notícias comunitárias locais. Desenvolvido como parte prática da disciplina de Cloud Computing.

## 🚀 Tecnologias Utilizadas

- **Front-end:** HTML5, CSS3 Avançado (Layout Responsivo e UI Moderna), JavaScript (Fetch API)
- **Back-end:** Node.js, Express.js
- **Banco de Dados:** PostgreSQL 15 (Alpine)
- **Containerização:** Docker e Docker Compose

---

## 🏗️ Arquitetura da Solução

A solução simula um ambiente real de Cloud Computing e DevOps através de uma infraestrutura multicontainer isolada em rede bridge:

1. **`jornal_app_container` (Aplicação Node.js):** Responsável por servir a interface web na porta `3000` e processar as requisições de cadastro (`POST /noticias`) e listagem (`GET /api/noticias`).
2. **`jornal_db_container` (Banco de Dados PostgreSQL):** Container dedicado ao armazenamento persistente dos dados. A aplicação só inicializa após a validação completa de integridade (Healthcheck) do banco.

---

## 🔐 Variáveis de Ambiente & Portas

### Portas Utilizadas
- **Aplicação:** `3000:3000` (Exposta localmente)
- **Banco de Dados:** `5432` (Interna na rede isolada do Docker)

### Variáveis de Configuração
As credenciais de comunicação mapeadas no ambiente são:
- `DB_HOST=db` (Aponta para o serviço do container de banco)
- `DB_USER=jornal_user`
- `DB_NAME=jornal_db`
- `DB_PASSWORD=senha123`

---

## 💾 Persistência de Dados

A infraestrutura conta com um volume Docker nomeado chamado `postgres_data`. Ele mapeia diretamente o diretório `/var/lib/postgresql/data` do container, garantindo que todas as notícias inseridas permaneçam salvas e integras mesmo se os containers forem derrubados (`docker compose down`) e recriados.

---

## 📦 Instruções de Execução

Siga o passo a passo abaixo para clonar, buildar e inicializar todo o ambiente:

### 1. Pré-requisitos
Certifique-se de possuir o **Docker** e o **Docker Compose** instalados em sua máquina.

### 2. Construir a Imagem Local da Aplicação
Na raiz do projeto (onde está o `Dockerfile`), execute:
```bash
docker compose build