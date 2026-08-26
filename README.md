# 🏥 Meditech HUB

[![Live Demo](https://img.shields.io/badge/Live_Demo-meditech--hub.vercel.app-22c55e?style=for-the-badge&logo=vercel&logoColor=white)](https://meditech-hub.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon_Serverless-4169E1?style=for-the-badge&logo=postgresql)](https://neon.tech/)
[![Prisma](https://img.shields.io/badge/Prisma-7.8.0-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Google Gemini](https://img.shields.io/badge/AI-Gemini_3.6_Flash-8E75B2?style=for-the-badge&logo=googlegemini)](https://ai.google.dev/)

> 🔗 **Live Production URL**: [https://meditech-hub.vercel.app/](https://meditech-hub.vercel.app/)

**Enterprise B2B Healthcare Equipment Procurement Platform & Clinical AI Advisor**

Meditech HUB is a modern, full-stack B2B healthcare procurement platform designed for hospitals, diagnostic centers, clinical procurement teams, and doctors to **discover, compare, specify, and request bulk quotations for critical medical equipment and hospital infrastructure**.

Integrated with **Google Gemini AI**, **Neon PostgreSQL**, and **Next.js 16 App Router**, Meditech HUB replaces conventional consumer e-commerce with a high-trust, B2B quotation and inquiry workflow built for enterprise healthcare procurement.

---

## 🌐 Live Platform & Architecture Highlights

```
                    ┌──────────────────────────────────────────────────────────┐
                    │                   MEDITECH HUB CLIENT                    │
                    │         (Next.js 16 App Router + Turbopack)              │
                    └────────────┬─────────────────────────────┬────────────────┘
                                 │                             │
                     HTTPS / JSON Requests             REST / NextAuth
                                 │                             │
                                 ▼                             ▼
                    ┌──────────────────────────────────────────────────────────┐
                    │                   NEXT.JS SERVER LAYER                   │
                    │  ├── Server Actions & Server Components                  │
                    │  ├── Route Handlers (/api/products, /api/inquiries, etc) │
                    │  ├── NextAuth JWT Session Authentication                 │
                    │  └── Prisma v7 Client with @prisma/adapter-pg            │
                    └────────────┬─────────────────────────────┬────────────────┘
                                 │                             │
                       Pooled Connection                 REST AI Engine
                                 │                             │
                                 ▼                             ▼
                    ┌─────────────────────────┐   ┌────────────────────────────┐
                    │     NEON POSTGRESQL     │   │   GOOGLE GEMINI 3.6 FLASH  │
                    │   Serverless Database   │   │     Clinical AI Advisor    │
                    │  (Connection Pooling)   │   │    (Server-Isolated Key)   │
                    └─────────────────────────┘   └────────────────────────────┘
```

---

## 🚀 Key Features

### 1. 🏥 Enterprise Medical Catalog & Discovery
- **10 Core Medical Categories**: Patient Monitoring, OT Equipment, ICU Ventilators & Life Support, Diagnostic Imaging (MRI, CT, C-Arm), Hospital Furniture, Surgical Instruments, Autoclaves, Emergency Systems, and more.
- **35+ Pre-Seeded Verified Equipment Items**: Complete with high-resolution imagery, technical parameter tables, ISO/CE certifications, Indian market price estimates, warranty, and minimum order quantities (MOQ).
- **PostgreSQL Case-Insensitive Search**: Multi-field full-text search across product name, model number, brand, category, subcategory, and specifications.

### 2. 🤖 Gemini AI Clinical Equipment Advisor
- **Powered by Google Gemini (`gemini-3.6-flash`)**: Real-time AI chatbot trained on hospital procurement contexts, technical device specs, and clinical comparisons.
- **Enterprise Security**: Strict server-side API key isolation with automated secret redacting in server logs and client-facing responses.

### 3. ⚖️ Multi-Parameter Equipment Comparison Engine
- Interactive side-by-side comparison matrix comparing up to 4 devices simultaneously across brands, model numbers, price displays, warranties, power ratings, and clinical parameter sets.

### 4. 🛒 B2B Quote Cart & RFQ Submission
- Consolidated multi-product B2B Quote Cart stored with local persistence.
- Single-click RFQ (Request for Quotation) dispatch capturing hospital details, budget estimates, procurement timelines, and itemized quantity arrays (`itemsJson`).

### 5. 🔐 NextAuth Role-Based Access Control (RBAC)
- Client registration & login for hospital procurement managers.
- Dedicated admin authentication (`ADMIN` role) with bcrypt password hashing and 2-hour JWT session expiry.

### 6. 📊 Admin Management Portal & Visual Analytics
- **Analytics Dashboard**: Interactive trends and category breakdown charts powered by **Recharts**.
- **Inquiry Management**: Review incoming RFQs, filter by status (`PENDING`, `REVIEWED`, `QUOTATION_SENT`, `COMPLETED`), and update status in real-time.
- **Inventory CRUD**: Create, edit, and delete medical products with dynamic JSON specifications, feature tags, and gallery URLs.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | [Next.js 16.2.6](https://nextjs.org/) (App Router, Turbopack, React Server Components) |
| **UI Library** | [React 19.2.4](https://react.dev/), Vanilla CSS Modules, CSS Tokens |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) (Strict Mode) |
| **Database** | [Neon Serverless PostgreSQL](https://neon.tech/) (v18.6) |
| **Database ORM** | [Prisma ORM 7.8.0](https://www.prisma.io/) (`@prisma/client`, `@prisma/adapter-pg`, `pg.Pool`) |
| **AI Engine** | [Google Gen AI SDK (@google/genai)](https://ai.google.dev/) — `gemini-3.6-flash` |
| **Authentication** | [NextAuth.js 4.24.14](https://next-auth.js.org/) (Credentials Provider, JWT Strategy, bcryptjs) |
| **Data Visualization** | [Recharts 3.8.1](https://recharts.org/) |
| **Icons & UI** | [Lucide React 1.14.0](https://lucide.dev/) |
| **Email Delivery** | [Nodemailer 7.0.13](https://nodemailer.com/) (Async background dispatch) |
| **Deployment** | [Vercel](https://vercel.com/) (Serverless Functions, Global Edge CDN) |

---

## 🗄️ Database Schema & Models

```text
User ───────────────────┐ (1:N)
 ├── id (UUID PK)       │
 ├── email (Unique)     ▼
 ├── password (bcrypt) Inquiry
 ├── role (ADMIN/USER)  ├── id (UUID PK)
 └── hospital           ├── customerName, email, phone, hospital
                        ├── inquiryType (GENERAL / QUOTATION / DEMO)
Product ─────────────── │ ├── status (PENDING / REVIEWED / COMPLETED)
 ├── id (UUID PK)       │ ├── quantity, location, budget, timeline
 ├── name, category     │ └── itemsJson (Stringified Quote Cart Array)
 ├── brand, modelNumber │
 ├── specifications     ▼
 ├── features, gallery  SavedProduct
 ├── minPrice, maxPrice  ├── userId ───► User(id)
 └── isVerified          └── productId ─► Product(id)
```

---

## 📁 Project Structure

```text
Meditech-HUB/
├── backups/                    # Timestamped JSON backups of SQLite/PostgreSQL data (gitignored)
├── docs/                       # Architecture diagrams and documentation
├── prisma/
│   ├── migrations/             # Version-controlled PostgreSQL baseline migrations
│   │   └── 20260827000000_init_postgresql/
│   │       └── migration.sql
│   ├── schema.prisma           # Prisma 7 PostgreSQL schema definition
│   └── seed.ts                 # Idempotent catalog & admin user seeder
├── public/
│   └── images/products/        # Medical equipment category image assets
├── scripts/
│   ├── backup-sqlite.ts        # SQLite JSON snapshot script
│   ├── import-postgres.ts      # High-fidelity PostgreSQL JSON importer
│   └── update-admin-password.ts# Secure administrative password hash updater
├── src/
│   ├── app/
│   │   ├── (auth)/             # Login & Registration pages
│   │   ├── about/              # Enterprise about & compliance details
│   │   ├── admin/              # Admin dashboard, inventory CRUD, inquiry manager
│   │   ├── api/
│   │   │   ├── analytics/      # Recharts monthly trend data API
│   │   │   ├── auth/           # NextAuth route handler
│   │   │   ├── chat/           # Google Gemini AI route handler
│   │   │   ├── dashboard/      # Client procurement portal API
│   │   │   ├── inquiries/      # RFQ submission & status update API
│   │   │   └── products/       # Equipment catalog search & filter API
│   │   ├── compare/            # Multi-device side-by-side comparison page
│   │   ├── contact/            # B2B quotation form & direct contact
│   │   ├── dashboard/          # Client procurement tracking dashboard
│   │   ├── products/           # Main catalog & [id] product detail page
│   │   └── services/           # Hospital equipment AMC & warranty services
│   ├── components/             # Reusable UI components (Navbar, Footer, Chatbot, QuoteCartDrawer)
│   ├── context/                # Client state providers (QuoteContext, CompareContext)
│   └── lib/                    # Server utilities (prisma.ts, email.ts, formatters.ts)
├── prisma.config.ts            # Prisma 7 migration datasource configuration
├── next.config.ts              # Next.js 16 Turbopack build configuration
└── package.json                # Dependencies and deployment scripts
```

---

## ⚙️ Getting Started (Local Development)

### 1. Prerequisites
- **Node.js**: v20.x or higher
- **PostgreSQL**: Neon Serverless PostgreSQL database (or local PostgreSQL instance)
- **Google AI Studio**: Gemini API key

### 2. Installation & Setup
```bash
# Clone the repository
git clone https://github.com/TheNeeleshsingh/Meditech-HUB.git
cd Meditech-HUB

# Install dependencies
npm install
```

### 3. Configure Environment Variables
Create a `.env.local` file in the root directory:

```env
# Database (Neon Serverless PostgreSQL)
DATABASE_URL="postgresql://user:password@ep-xyz-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"

# NextAuth Configuration
NEXTAUTH_SECRET="your_32_char_random_secret_here"
NEXTAUTH_URL="http://localhost:3000"

# Google Gemini AI Integration
GEMINI_API_KEY="AIzaSyYourGeminiApiKeyHere"
GEMINI_MODEL="gemini-3.6-flash"

# Administrative & Notification Configuration
ADMIN_EMAIL="admin@meditechhub.com"
ADMIN_PASSWORD="YourSecureAdminPassword123"
NOTIFICATION_EMAIL="procurement@meditechhub.com"

# (Optional) SMTP Email Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="Meditech HUB <noreply@meditechhub.com>"
```

### 4. Database Setup & Seeding
```bash
# Generate Prisma 7 Client
npx prisma generate

# Apply PostgreSQL baseline migration
npx prisma migrate deploy

# Seed the 35+ verified medical equipment catalog items & admin account
npm run db:seed
```

### 5. Start the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 NPM Scripts Reference

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack. |
| `npm run build` | Compiles optimized production bundle across all routes. |
| `npm run start` | Runs the compiled production Next.js server. |
| `npm run postinstall` | Automatically executes `prisma generate` upon deployment. |
| `npm run db:seed` | Idempotently seeds initial catalog products and admin account without deleting data. |
| `npm run db:import` | Imports JSON backup snapshot into Neon PostgreSQL. |
| `npm run db:backup` | Generates a timestamped JSON snapshot of database records into `/backups/`. |

---

## 🚀 Production Deployment (Vercel)

Meditech HUB is optimized for continuous deployment on **Vercel**:

1. **Import Git Repository** into your Vercel dashboard.
2. **Configure Environment Variables** in Vercel Project Settings:
   - `DATABASE_URL` *(Your Neon PostgreSQL pooled connection string)*
   - `NEXTAUTH_SECRET` *(Generated random string)*
   - `NEXTAUTH_URL` *(Your live Vercel domain e.g., `https://meditech-hub.vercel.app`)*
   - `GEMINI_API_KEY` *(Your Google AI Studio key)*
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD` *(Your administrative credentials)*
   - `NOTIFICATION_EMAIL` *(Your procurement team email)*
3. **Build & Output Settings**:
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install` *(Triggers `postinstall` to generate Prisma Client)*
4. **Deploy**: Deploy the main branch.

---

## 🔒 Security & Best Practices

- **Zero Client-Side Secrets**: All database queries, NextAuth secrets, and Gemini API calls execute exclusively on the server runtime.
- **Log Sanitization**: Automated redacting prevents credentials or API keys from ever leaking into console output or error logs.
- **Git Protection**: `.gitignore` strictly blocks all `.env*` files, database files (`*.db`), and backup files (`/backups/`) from being committed to version control.
- **Connection Pooling**: Uses `@prisma/adapter-pg` with bounded connection pool limits to prevent connection exhaustion in serverless environments.

---

## 👨‍💻 Developer & Maintenance

**Neelesh Singh**  
GitHub: [@TheNeeleshsingh](https://github.com/TheNeeleshsingh)

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
