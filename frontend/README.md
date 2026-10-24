# Task Manager UI - Frontend

Interfaccia moderna e responsive per la gestione di task, costruita con React, TypeScript e TailwindCSS.

## 🎯 Caratteristiche

- **React 18** - Libreria UI moderna
- **TypeScript** - Type safety completo
- **TailwindCSS** - Styling utility-first
- **Zustand** - State management leggero
- **TanStack Query** - Data fetching e caching
- **React Router** - Navigation
- **Vite** - Build tool veloce
- **Playwright** - E2E testing
- **Responsive Design** - Mobile-first approach

## 🚀 Setup

### Prerequisiti

- Node.js 18+
- npm o yarn
- API servite su `http://localhost:3000`

### Installazione

```bash
npm install
```

### Configurazione Ambiente

```bash
cp .env.example .env
```

oppure
Crea un file `.env` nella radice frontend:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### Avvio Sviluppo

```bash
npm run dev
```

SPA disponibile su `http://localhost:5173`

## 🏗️ Architettura

### Struttura Componenti

```
src/
├── components/
│   ├── Dashboard.tsx         # Pagina principale
│   ├── LoginPage.tsx         # Login/Register
│   ├── TaskForm.tsx          # Form creazione/edit
│   ├── TaskList.tsx          # Lista task
│   └── App.tsx               # Layout root
│
├── hooks/
│   └── useTasks.ts           # Custom hook per task
│
├── services/
│   └── api.service.ts        # Chiamate API
│
├── store/
│   └── authStore.ts          # Auth state (Zustand)
│
├── types/
│   └── index.ts              # TypeScript types
│
├── styles/
│   └── index.css             # Global styles
│
├── tests/
│   └── e2e/
│       └── tasks.spec.ts     # Playwright E2E tests
│
├── main.tsx                  # Entry point
└── index.html                # HTML template
```

## 📱 Pagine Principali

### Login Page
- Registrazione nuovo utente
- Login con email/password
- Validazione form lato client
- Salvataggio token JWT in localStorage

### Dashboard
- Lista task con filtri
- Pulsanti per creare/modificare/eliminare task
- Visualizzazione status e priority
- Ricerca task

### Task Form
- Creazione nuovo task
- Modifica task esistente
- Campi: titolo, descrizione, status, priority
- Validazione form

### Task List
- Visualizzazione task in griglia/lista
- Filtri per status
- Ordinamento
- Paginazione

## 🔧 Configurazione

### Vite Config
```bash
npm run dev      # Modalità sviluppo
npm run build    # Build produzione
npm run preview  # Preview build locale
```

### TypeScript
```bash
npm run type-check  # Verifica tipi
```

## 🧪 Testing

### E2E Tests con Playwright

**Setup**
```bash
# Installa browser Chromium
npx playwright install chromium
```

**Esegui Test**
```bash
npm run test:e2e        # Esegui tutti i test
npm run test:e2e:ui     # UI debug mode
npm run test:e2e:debug  # Debug mode
```

**Configurazione**
- File config: [playwright.config.ts](./playwright.config.ts)
- Test file: [src/tests/e2e/tasks.spec.ts](./src/tests/e2e/tasks.spec.ts)

## 📦 Dipendenze Principali

| Pacchetto | Versione | Uso |
|-----------|----------|-----|
| react | 18+ | UI framework |
| typescript | 5+ | Type safety |
| vite | 5+ | Build tool |
| tailwindcss | 3+ | Styling |
| zustand | 4+ | State management |
| @tanstack/react-query | 5+ | Data fetching |
| react-router-dom | 6+ | Routing |
| axios | 1+ | HTTP client |
| playwright | 1+ | E2E testing |
| postcss | 8+ | CSS processing |

## 🎨 Styling

### TailwindCSS

Configurazione in [tailwind.config.js](./tailwind.config.js)

Utilizzo in componenti:
```tsx
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow">
  <h2 className="text-lg font-semibold text-gray-900">Task</h2>
</div>
```

### PostCSS

Configurazione in [postcss.config.js](./postcss.config.js)

## 🔐 Autenticazione

### Flow Login
1. User inserisce email/password
2. Frontend chiama POST `/api/auth/login`
3. Backend ritorna JWT token
4. Token salvato in localStorage
5. Token incluso in header `Authorization: Bearer {token}` per richieste protette

### Logout
- Token rimosso da localStorage
- Redirect a login page

### Token Refresh
Gestito tramite TanStack Query con interceptor automatico

## 📡 API Integration

### API Service

File: [src/services/api.service.ts](./src/services/api.service.ts)

```tsx
// Creazione task
await api.createTask({ title, description, priority, status })

// Lettura task
const tasks = await api.getTasks({ status, priority, search })

// Aggiornamento task
await api.updateTask(id, { status, priority })

// Eliminazione task
await api.deleteTask(id)
```

### Custom Hook

File: [src/hooks/useTasks.ts](./src/hooks/useTasks.ts)

```tsx
const { tasks, isLoading, error, createTask, updateTask, deleteTask } = useTasks()
```

## 📊 State Management

### Zustand Auth Store

File: [src/store/authStore.ts](./src/store/authStore.ts)

```tsx
const { user, token, login, logout } = useAuthStore()
```

## 🚢 Produzione

### Build

```bash
npm run build
```

Genera cartella `dist/` con file statici ottimizzati

### Deploy

```bash
# Build Docker container
docker build -t task-manager-frontend .

# Run
docker run -p 80:80 task-manager-frontend
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Cambia porta in vite.config.ts
export default {
  server: {
    port: 5174
  }
}
```

### CORS Errors
- Assicurati che backend sia running
- Verifica VITE_API_BASE_URL nel .env
- Controlla CORS settings nel backend

### Token Expired
- Token automaticamente refreshato se disponibile
- Altrimenti user reindirizzato a login

## 📖 Documentazione Aggiuntiva

- Vedi [../README.md](../README.md) per documentazione progetto globale
- Vedi [../backend/README.md](../backend/README.md) per documentazione API
- Documentazione Vite: https://vitejs.dev
- Documentazione React: https://react.dev
- Documentazione TailwindCSS: https://tailwindcss.com
- Documentazione Playwright: https://playwright.dev
