# 🏥 Meditech HUB

## Enterprise B2B Healthcare Equipment Procurement Platform

Meditech HUB is a full-stack B2B healthcare procurement platform designed to help hospitals, clinics, doctors, and healthcare procurement teams **discover, compare, and request quotations for medical equipment and hospital supplies**.

Unlike a conventional e-commerce platform, Meditech HUB focuses on **B2B healthcare procurement**, where equipment discovery, technical specifications, comparison, quotation requests, and supplier communication are central to the purchasing process.

---

## 🌐 Platform Overview

Meditech HUB provides a centralized platform where healthcare organizations can:

* Browse medical equipment
* Search and filter products
* Explore technical specifications
* Compare equipment
* Add products to a quote request
* Submit procurement inquiries
* Track inquiry status
* Manage procurement requirements
* Access a dedicated client dashboard
* Manage products and inquiries through an admin portal

### Core Procurement Workflow

```text
Discover Equipment
        ↓
Search & Filter
        ↓
View Product Details
        ↓
Compare Products
        ↓
Add to Quote
        ↓
Request Best Quote
        ↓
Submit Inquiry
        ↓
Admin Reviews Requirement
        ↓
Quotation / Procurement
```

---

# 🚀 Key Features

### 🏥 Medical Equipment Marketplace

Browse healthcare equipment and hospital supplies through structured categories designed for hospitals, clinics, diagnostic centers, and healthcare professionals.

### 🔎 Advanced Product Discovery

Search and filter equipment by:

* Product name
* Brand
* Category
* Subcategory
* Availability
* Price range
* Product specifications

### 📋 Detailed Product Pages

Product pages provide relevant information such as:

* Product images
* Manufacturer / brand
* Model number
* Category
* Approximate Indian market price
* Availability
* Key specifications
* Warranty information
* MOQ
* Delivery information
* Related equipment

### ⚖️ Product Comparison

Compare medical equipment side-by-side based on:

* Brand
* Model
* Price
* Specifications
* Warranty
* Availability
* MOQ

### 💬 B2B Quote Request

Instead of a conventional "Buy Now" workflow, Meditech HUB focuses on:

**Get Best Quote**

Buyers can submit their equipment requirements and request pricing based on quantity, configuration, and procurement requirements.

### 🛒 Quote Cart

Add multiple products to a single quote request and submit a consolidated procurement inquiry.

### 🔐 Authentication

Secure authentication and role-based access for clients and administrators.

### 📦 Admin Inventory Management

Administrators can:

* Add products
* Edit products
* Delete products
* Manage inventory
* Update product information
* Manage availability
* Manage product images

### 📊 Admin Dashboard

The administrative portal provides visibility into:

* Inventory
* Customer inquiries
* Product activity
* Procurement requests
* Business analytics

### 📩 Inquiry Management

Administrators can review and manage procurement inquiries submitted by healthcare organizations.

---

# 🏷️ Equipment Categories

Meditech HUB is designed to support a broad range of medical equipment and hospital infrastructure.

### Patient Monitoring Equipment

* Multipara Monitor
* ICU Monitor
* Bedside Monitor
* ECG Monitor
* SpO₂ Monitor
* Blood Pressure Monitor
* Fetal Monitor
* Central Monitoring Station
* Capnography Monitor
* Cardiac Monitor
* Vital Signs Monitor

### Operation Theatre Equipment

* OT Table
* OT Light
* Shadowless Lamp
* Electrosurgical Unit
* Diathermy Machine
* Surgical Microscope
* Anesthesia Machine
* Endoscopy Tower

### Hospital Furniture

* ICU Bed
* Fowler Bed
* Semi Fowler Bed
* Electric Hospital Bed
* Patient Bed
* Examination Couch
* Stretcher
* Wheelchair
* Overbed Table
* Bedside Locker
* Instrument Trolley
* Crash Cart
* Medicine Trolley
* Patient Transfer Trolley

### Diagnostic Equipment

* ECG Machines
* Ultrasound Systems
* X-Ray Systems
* Spirometers
* Holter Monitors
* Stress Test Systems

### Life Support Equipment

* Ventilators
* ICU Ventilators
* Transport Ventilators
* CPAP Machines
* BiPAP Machines
* Defibrillators
* Oxygen Concentrators
* Suction Machines

### Surgical Instruments

* Surgical Forceps
* Surgical Scissors
* Retractors
* Needle Holders
* Surgical Clamps
* Dressing Forceps
* Hemostatic Forceps

### Imaging Equipment

* MRI Systems
* CT Scanners
* Ultrasound Systems
* Digital X-Ray Systems
* C-Arm Systems
* Mammography Systems

### Laboratory Equipment

* Centrifuges
* Microscopes
* Hematology Analyzers
* Biochemistry Analyzers
* Incubators
* Autoclaves
* Laboratory Refrigerators
* Blood Bank Refrigerators

### Emergency & Critical Care

* Defibrillators
* Emergency Trolleys
* Crash Carts
* Ventilators
* Suction Units
* Patient Monitoring Systems

---

# 🛠️ Technology Stack

| Layer           | Technology         |
| --------------- | ------------------ |
| Frontend        | Next.js            |
| UI              | React              |
| Language        | TypeScript         |
| Backend         | Next.js API Routes |
| Database        | PostgreSQL         |
| ORM             | Prisma             |
| Authentication  | NextAuth           |
| Charts          | Recharts           |
| Icons           | Lucide React       |
| Version Control | Git & GitHub       |

> Keep this section synchronized with the actual technologies used in the project.

---

# 🏗️ System Architecture

```text
                    MEDITECH HUB
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
   Buyer Portal      Admin Portal      Database
        │                │                │
        │                │                ▼
        │                │             Prisma
        │                │                │
        ▼                ▼                ▼
 Product Catalog     Inventory       PostgreSQL
 Search & Filter     Management
 Comparison          Inquiry Mgmt
 Quote Requests      Analytics
        │                │
        └────────┬───────┘
                 ▼
          Next.js API Layer
```

---

# 📁 Project Structure

```text
Meditech-HUB/
│
├── docs/
│   └── screenshots/
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── public/
│   └── images/
│       └── products/
│
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── products/
│   │   ├── inquiries/
│   │   ├── compare/
│   │   └── api/
│   │
│   ├── components/
│   └── lib/
│
├── types/
│
├── .gitignore
├── package.json
└── README.md
```

---

# 🖥️ Platform Preview

> Add screenshots from the actual application to `docs/screenshots/`.

### Homepage

![Meditech HUB Homepage](docs/screenshots/homepage.png)

### Equipment Catalog

![Medical Equipment Catalog](docs/screenshots/equipment-catalog.png)

### Product Details

![Product Details](docs/screenshots/product-details.png)

### Product Comparison

![Product Comparison](docs/screenshots/comparison.png)

---

# 🔄 B2B Procurement Workflow

Meditech HUB is designed around a quotation-based procurement workflow rather than conventional online retail.

```text
Hospital / Doctor
       │
       ▼
Discover Equipment
       │
       ▼
Search & Filter
       │
       ▼
Review Specifications
       │
       ▼
Compare Products
       │
       ▼
Add Products to Quote
       │
       ▼
Submit Procurement Inquiry
       │
       ▼
Meditech HUB Admin
       │
       ▼
Review Requirement
       │
       ▼
Quotation / Customer Contact
```

This workflow is particularly suitable for high-value medical equipment where **configuration, quantity, warranty, delivery, installation, and supplier pricing** may vary between procurement requests.

---

# 🗄️ Database Architecture

The application uses Prisma as the ORM with PostgreSQL as the database.

Core entities include concepts such as:

```text
User
 │
 ├── Authentication
 ├── Profile
 └── Role

Product
 │
 ├── Name
 ├── Brand
 ├── Model
 ├── Category
 ├── Price
 ├── Availability
 ├── Specifications
 └── Images

Inquiry
 │
 ├── Buyer
 ├── Products
 ├── Quantity
 ├── Requirements
 └── Status
```

---

# ⚙️ Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/TheNeeleshsingh/Meditech-HUB.git
```

```bash
cd Meditech-HUB
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Configure Environment Variables

Create a file named:

```text
.env.local
```

Add the environment variables required by the application.

Example:

```env
DATABASE_URL="your_database_url"
NEXTAUTH_SECRET="your_secret"
```

> Never commit `.env.local`, API keys, database credentials, or authentication secrets to GitHub.

## 4. Generate Prisma Client

```bash
npx prisma generate
```

## 5. Configure Database

If the project uses Prisma migrations:

```bash
npx prisma migrate dev
```

If the project uses database seeding:

```bash
npx tsx prisma/seed.ts
```

## 6. Start Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

# 🧪 Testing & Validation

Before deployment, verify the major application workflows:

```text
✓ Homepage
✓ Equipment Catalog
✓ Product Search
✓ Product Filters
✓ Product Details
✓ Product Images
✓ Product Comparison
✓ Quote Request
✓ Inquiry Submission
✓ Authentication
✓ Client Dashboard
✓ Admin Dashboard
✓ Admin Inventory
✓ Add Product
✓ Edit Product
✓ Delete Product
✓ Inquiry Management
✓ Responsive Layout
```

Run the production build:

```bash
npm run build
```

---

# 🚀 Deployment

Meditech HUB is built with Next.js and can be deployed on a Next.js-compatible hosting platform.

Before deploying:

1. Configure production environment variables.
2. Configure the production database.
3. Generate the Prisma client.
4. Apply the required database migrations.
5. Verify authentication configuration.
6. Run the production build.
7. Test the complete procurement workflow.

---

# 🔮 Future Improvements

Potential future capabilities include:

* Supplier management
* Advanced quotation management
* PDF quotation generation
* Procurement status tracking
* Buyer-supplier messaging
* Hospital account management
* Purchase order management
* Advanced business analytics
* Supplier performance analytics
* Reorder workflows
* WhatsApp inquiry integration
* Multi-supplier quotation comparison
* Product brochure management
* Advanced procurement analytics

---

# 🎯 Project Objective

Meditech HUB aims to simplify medical equipment discovery and B2B procurement by providing healthcare organizations with a centralized platform for:

**Medical Equipment Discovery**

*

**Product Comparison**

*

**Technical Specifications**

*

**B2B Quote Requests**

*

**Procurement Inquiries**

*

**Administrative Management**

The long-term vision is to build a trusted digital procurement platform specifically designed for the healthcare equipment market in India.

---

## 👨‍💻 Developer

**Neelesh Singh**

Built with Next.js, React, TypeScript, Prisma and PostgreSQL.
