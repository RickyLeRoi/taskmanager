# Task Manager - Applicazione Full-Stack

Applicazione completa per la gestione di attività con autenticazione sicura, API REST, e interfaccia moderna. Progettata con architettura pulita, testing completo e best practices di sviluppo.

## 📋 Contenuto

- **Backend** - REST API con Node.js, Express, TypeScript e PostgreSQL
- **Frontend** - React SPA con TypeScript e TailwindCSS
- **Database** - PostgreSQL con Prisma ORM
- **Testing** - Jest (unit), integration tests e Playwright (E2E)

## ⚙️ Requisiti

- Node.js 18+ e npm/yarn
- Docker e Docker Compose
- PostgreSQL 14+ (o tramite Docker)

## 🚀 Avvio Rapido

### Backend

```bash
cd backend
npm install
docker-compose up -d
cp .env.example .env
npm run prisma:migrate
npm run prisma:generate
npm run dev
```

API disponibile su `http://localhost:3000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

SPA disponibile su `http://localhost:5173`

## 🧪 Test

### Backend
```bash
cd backend
npm test                 # Esegui tutti i test
npm run test:watch      # Modalità watch
npm run test:integration # Solo test di integrazione
```

### Frontend
```bash
cd frontend
npm run test:e2e        # Test end-to-end
npm run test:e2e:ui     # Interfaccia di debug
```

## 📦 Build per Produzione

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

La build sarà in `frontend/dist/`

## 🏗️ Struttura Progetto

```
.
├── backend/
│   ├── src/
│   │   ├── controllers/     # Handler richieste
│   │   ├── services/        # Logica di business
│   │   ├── routes/          # Rotte API
│   │   ├── middleware/      # Autenticazione, validazione, errori
│   │   ├── utils/           # JWT, validazione
│   │   └── tests/           # Unit e integration test
│   ├── prisma/
│   │   └── schema.prisma    # Schema database
│   ├── docker-compose.yml
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # Componenti React
    │   ├── hooks/           # Custom hooks
    │   ├── services/        # Chiamate API
    │   ├── store/           # State management
    │   ├── types/           # Definizioni TypeScript
    │   └── tests/           # Test E2E
    └── package.json
    │   ├── store/        # State management
    │   └── tests/        # E2E tests
    └── playwright.config.ts
```

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 18+
- **Language:** TypeScript 5.3
- **Framework:** Express.js 4.18
- **ORM:** Prisma 5.8
- **Database:** PostgreSQL 16
- **Authentication:** JWT + bcryptjs
- **Validation:** Zod
- **Testing:** Jest + Supertest

### Frontend
- **Library:** React 18
- **Language:** TypeScript 5.3
- **Build Tool:** Vite 5
- **Styling:** TailwindCSS 3.4
- **State:** Zustand
- **Data Fetching:** TanStack Query
- **HTTP Client:** Axios
- **Testing:** Playwright
- **Icons:** Lucide React

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Registrazione
- `POST /api/auth/login` - Login  
- `GET /api/auth/profile` - Profilo (auth required)

### Tasks
- `POST /api/tasks` - Crea task
- `GET /api/tasks` - Lista tasks (filtri opzionali)
- `GET /api/tasks/stats` - Statistiche
- `GET /api/tasks/:id` - Dettaglio task
- `PUT /api/tasks/:id` - Aggiorna task
- `DELETE /api/tasks/:id` - Elimina task

## 🔒 Security

- Password hashate con bcrypt (10 salt rounds)
- JWT con secret sicuro (min 32 caratteri)
- Validazione input completa
- CORS configurato
- Sanitizzazione dati
- Nessuna esposizione di informazioni sensibili

## 📄 License

MIT License - Vedi LICENSE file per dettagli

## 👨‍💻 Author

**Riccardo Giordano** - [GitHub](https://github.com/RickyLeRoi)

---

Made with ❤️ by RickyLeRoi
