# ALLEY STREET Backend (Spring Boot)

## Requisitos
- Java 21
- Maven (ou você pode instalar o Maven Wrapper depois)

## Rodar
```bash
cd backend
mvn spring-boot:run
```

API base: `http://localhost:8080`

Health: `GET /actuator/health`

## Endpoints
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products` (admin)
- `PUT /api/products/{id}` (admin)
- `DELETE /api/products/{id}` (admin)
- `POST /api/checkout`
- `GET /api/orders` (admin)
- `GET /api/orders/{orderId}` (admin)

## Admin (Basic Auth)
- Usuário/senha vem de env vars:
	- `ALLEY_ADMIN_USER` (default: `admin`)
	- `ALLEY_ADMIN_PASS` (default: `admin123`)

Exemplo:
```bash
curl -u admin:admin123 -X POST http://localhost:8080/api/products \
	-H "Content-Type: application/json" \
	-d '{"name":"Item","category":"Teste","price":10,"image":"https://...","description":"..."}'
```

## Observações
- CORS liberado para `http://localhost:4200` em rotas `/api/**`.
- Persistência agora usa H2 (arquivo local em `./data/`).

## PostgreSQL (opcional)

Se você quiser rodar com PostgreSQL (em vez de H2), basta ter um PostgreSQL rodando localmente (instalado na sua máquina ou em outro host) e ativar o profile `postgres`.

### 1) Criar o banco e usuário (exemplo)
Exemplo via `psql` (ajuste conforme seu ambiente):

```sql
CREATE DATABASE alleystreet;
CREATE USER alleystreet WITH ENCRYPTED PASSWORD 'alleystreet';
GRANT ALL PRIVILEGES ON DATABASE alleystreet TO alleystreet;
```

### 2) Rodar o backend com profile postgres
```bash
cd backend
SPRING_PROFILES_ACTIVE=postgres mvn spring-boot:run
```

Se quiser alterar host/porta (padrão `localhost:5432`):
- `POSTGRES_HOST`
- `POSTGRES_PORT`

E para ajustar a conexão/credenciais:
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
