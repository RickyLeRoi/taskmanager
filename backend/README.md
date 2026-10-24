# Task Manager API - Backend

REST API completa per la gestione di task con autenticazione JWT, validazione dei dati e database PostgreSQL.

## 🎯 Caratteristiche

- **Autenticazione JWT** - Sicurezza con token bearer
- **Hash Password** - bcrypt per password sicure
- **CRUD Completo** - Create, Read, Update, Delete task
- **Validazione Dati** - Zod schema validation
- **Filtri Avanzati** - Per status, priority e ricerca
- **Statistiche** - Endpoint per metriche task
- **Error Handling** - Gestione errori centralizzata
- **Testing** - Unit test e integration test con Jest
- **TypeScript** - Type safety completo

## 🚀 Setup

### Prerequisiti

- Node.js 18+
- Docker e Docker Compose
- npm o yarn

### Installazione

```bash
npm install
docker-compose up -d    # Avvia database PostgreSQL
npm run prisma:migrate  # Esegui migrazioni Prisma
npm run prisma:generate # Genera client Prisma
```

### Configurazione Ambiente

```bash
cp .env.example .env
```

oppure
Crea un file `.env` nella radice backend:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/taskmanager
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=24h
PORT=3000
NODE_ENV=development
```

### Avvio API

```bash
npm run dev
```

API disponibile su `http://localhost:3000`

## 📚 API Endpoints

### Autenticazione

**Registrazione**
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "user",
  "email": "user@example.com",
  "password": "password123"
}
```

**Login**
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Profilo Utente** (autenticato)
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

### Task Management

**Crea Task** (autenticato)
```http
POST /api/tasks
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Titolo task",
  "description": "Descrizione opzionale",
  "priority": "high",
  "status": "todo"
}
```

**Leggi Task** (autenticato)
```http
GET /api/tasks
Authorization: Bearer {token}
```

Query params opzionali:
- `status` - Filter per status (todo, in_progress, done)
- `priority` - Filter per priority (low, medium, high)
- `search` - Ricerca nel titolo e descrizione

**Leggi Task Specifico** (autenticato)
```http
GET /api/tasks/:id
Authorization: Bearer {token}
```

**Aggiorna Task** (autenticato)
```http
PUT /api/tasks/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Titolo aggiornato",
  "status": "in_progress",
  "priority": "medium"
}
```

**Elimina Task** (autenticato)
```http
DELETE /api/tasks/:id
Authorization: Bearer {token}
```

**Statistiche** (autenticato)
```http
GET /api/tasks/stats
Authorization: Bearer {token}
```

Ritorna: `{ total, completed, pending, byPriority }`

## 🧪 Test

### Esegui Tutti i Test
```bash
npm test
```

### Watch Mode
```bash
npm run test:watch
```

### Integration Test
```bash
npm run test:integration
```

### Coverage
```bash
npm test -- --coverage
```

Configurazione test in [jest.config.js](./jest.config.js)

## 📦 Struttura Progetto

```
backend/
├── src/
│   ├── controllers/          # Request handlers
│   │   ├── auth.controller.ts
│   │   └── task.controller.ts
│   │
│   ├── services/             # Business logic
│   │   ├── auth.service.ts
│   │   └── task.service.ts
│   │
│   ├── routes/               # API routes
│   │   ├── auth.routes.ts
│   │   └── task.routes.ts
│   │
│   ├── middleware/           # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── validation.middleware.ts
│   │
│   ├── utils/                # Utility functions
│   │   ├── jwt.utils.ts
│   │   └── validation.utils.ts
│   │
│   ├── tests/                # Test suite
│   │   ├── unit/
│   │   └── integration/
│   │
│   └── app.ts                # Express app setup
│
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── migrations/           # Migration files
│
├── docker-compose.yml        # PostgreSQL container
├── jest.config.js            # Jest configuration
├── tsconfig.json             # TypeScript config
└── package.json
```

## 🛠️ Tecnologie

- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Zod** - Schema validation
- **bcrypt** - Password hashing
- **Jest** - Testing framework

## 📝 Environment Variables

| Variabile | Descrizione | Esempio |
|-----------|-------------|---------|
| DATABASE_URL | Connessione PostgreSQL | postgresql://user:pass@localhost:5432/db |
| JWT_SECRET | Secret per JWT token | your_secret_key |
| JWT_EXPIRE | Scadenza token | 24h |
| PORT | Porta server | 3000 |
| NODE_ENV | Ambiente | development, production |

## 🚢 Produzione

### Build
```bash
npm run build
```

### Start
```bash
npm start
```

## 📖 Documentazione Aggiuntiva

- Vedi [../README.md](../README.md) per documentazione progetto globale
- Vedi [../frontend/README.md](../frontend/README.md) per il frontend
