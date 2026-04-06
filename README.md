# Fintrack — Financial Dashboard

A production-grade financial tracking dashboard built with React. Features a clean black-and-white design system, dark mode, skeleton loading, undo-delete toasts, and one-click Vercel deployment.

---

## ✦ Live Demo

Deploy to Vercel in 60 seconds — see [Deployment](#-deployment) below.

---

## ✦ Setup Instructions

### Prerequisites
- Node.js v18+
- npm v9+

### Install & Run

```bash
# 1. Unzip / clone the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
# → Opens at http://localhost:5173

# 4. Build for production
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## ✦ Project Structure

```
finance-dashboard/
├── vercel.json                        # Vercel deployment config
├── vite.config.js                     # Vite build config
├── package.json
├── index.html
└── src/
    ├── App.jsx                        # Root shell — layout, routing, ToastStack
    ├── main.jsx                       # React DOM entry point
    ├── context/
    │   └── AppContext.jsx             # Global state (useReducer)
    ├── data/
    │   └── transactions.js            # 30 seed transactions + CATEGORIES constant
    ├── pages/
    │   ├── Dashboard.jsx              # Overview — skeleton then KPI cards + charts
    │   ├── Transactions.jsx           # Full table with filters, sort, pagination, CRUD
    │   └── Insights.jsx               # Analytics — cashflow chart, monthly comparison
    ├── components/
    │   ├── Sidebar.jsx                # Navigation with active state + role indicator
    │   ├── Header.jsx                 # Top bar — dark mode, export, role toggle
    │   ├── SummaryCards.jsx           # 4 KPI summary cards
    │   ├── BalanceTrendChart.jsx      # Monthly grouped bar chart (Recharts)
    │   ├── SpendingBreakdown.jsx      # Donut chart + category progress bars
    │   ├── RecentTransactions.jsx     # Mini table for dashboard
    │   ├── TransactionModal.jsx       # Add / Edit form with validation
    │   ├── SkeletonDashboard.jsx      # Shimmer skeleton shown during API fetch
    │   └── ToastStack.jsx             # Undo-delete toast notifications
    ├── utils/
    │   ├── calculations.js            # Summary, monthly, category, insights
    │   ├── format.js                  # Currency (INR) + date formatters
    │   └── export.js                  # CSV export utility
    └── styles/
        └── globals.css                # Full design system with dark/light tokens
```

---

## ✦ Features

### Dashboard Overview
- 4 KPI cards — Total Balance, Income, Expenses, Savings Rate
- Monthly grouped bar chart comparing income vs. expenses
- Donut chart + per-category progress bars for spending
- Last 8 transactions in a compact table

### Transactions
- Paginated table (10 rows/page) with all transaction details
- Full-text search across description and category
- Filters by type, category, and date range
- Click-to-sort on any column header
- Admin: Add, Edit, Delete via modal form — Viewer: read-only

### Insights
- Top spending category with % of total expenses
- Savings rate with contextual coaching text
- Average monthly income and expense
- Net cashflow area chart over time
- Full monthly comparison table

### Role-Based UI
| Feature | Viewer | Admin |
|---|---|---|
| View all pages | ✅ | ✅ |
| Filter, search, sort | ✅ | ✅ |
| Export CSV | ✅ | ✅ |
| Add transaction | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |

Switch roles via the Role button in the header. Persists across sessions.

---

## ✦ Enhancements

### 🌙 Dark Mode
Toggle via the moon/sun icon in the header. Built on CSS custom properties — the entire UI adapts (sidebar, cards, inputs, charts, toasts, modals) with no flicker on reload.

```css
:root            { --card-bg: #ffffff; --text-primary: #0a0a0a; }
[data-theme="dark"] { --card-bg: #161616; --text-primary: #f0f0f0; }
```

**File:** `src/styles/globals.css` — semantic token layer at the top.

### ⏳ Skeleton Loading
A 1.2 second simulated API delay fires on mount. During this time the Dashboard shows animated shimmer placeholders matching the exact layout — 4 summary cards, 2 charts, and a 5-row transaction skeleton. Content fades in once resolved.

**File:** `src/components/SkeletonDashboard.jsx`

### ↩️ Undo Delete
Deleting a transaction fires immediately with no confirmation dialog. A toast appears at the bottom of the screen showing what was deleted, with an Undo button that restores the transaction exactly. Auto-dismisses after 5 seconds with a live progress bar. Multiple deletions stack independently.

**Files:** `src/components/ToastStack.jsx`, action handlers in `src/context/AppContext.jsx`

### 🚀 Vercel Deployment
`vercel.json` in the root handles all config. See deployment steps below.

---

## ✦ Deployment

### Option A — Vercel CLI (fastest)

```bash
npm i -g vercel
vercel
# Follow prompts → your app is live in ~60 seconds
```

### Option B — Vercel Dashboard

1. Push the project to a GitHub repo
2. Go to vercel.com/new and import the repo
3. Vercel auto-detects Vite — click Deploy
4. Every `git push` auto-deploys from then on

### Option C — Netlify Drop

```bash
npm run build
# Drag and drop the dist/ folder to netlify.com/drop
```

---

## ✦ State Shape

```js
state = {
  transactions: Transaction[],  // persisted to localStorage
  role: "viewer" | "admin",     // persisted to localStorage
  filters: { search, category, type, dateFrom, dateTo },
  sortBy: string,
  sortDir: "asc" | "desc",
  theme: "light" | "dark",      // persisted to localStorage
  isLoading: boolean,           // simulates 1.2s API fetch on mount
  toasts: Toast[],              // undo-delete notifications
}
```

---

## ✦ Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite 5 | Build tool + dev server |
| Recharts 2 | Bar, area, and pie charts |
| lucide-react | Icon library |
| CSS custom properties | Design system + dark mode theming |
| Context API + useReducer | State management |
| localStorage | Data + preference persistence |
