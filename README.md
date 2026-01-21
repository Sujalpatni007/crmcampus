# Contacts CRM

A simple, production-ready CRM web application for managing contacts. Built with Next.js 14+, TypeScript, Prisma, and Neon Postgres.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=flat-square&logo=prisma)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4+-38B2AC?style=flat-square&logo=tailwind-css)

## Features

- ✅ **CRUD Operations**: Create, Read, Update, and Delete contacts
- ✅ **Search**: Search contacts by name, phone, or email
- ✅ **Validation**: Zod-powered form validation with error messages
- ✅ **Server Actions**: Type-safe server actions for all operations
- ✅ **Responsive Design**: Clean, modern UI with TailwindCSS
- ✅ **Production Ready**: Built for deployment on Vercel

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Database**: Neon Postgres (FREE tier)
- **ORM**: Prisma
- **Styling**: TailwindCSS
- **Validation**: Zod
- **Deployment**: Vercel

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard with contact list and search |
| `/add` | Add new contact form |
| `/edit/[id]` | Edit existing contact form |

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: 20+)
- npm or yarn
- A [Neon](https://neon.tech) account (free tier available)

### 1. Clone the Repository

```bash
git clone https://github.com/Sujalpatni007/crmcampus.git
cd crmcampus
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and update with your Neon database credentials:

```bash
cp .env.example .env
```

Edit `.env` and replace the `DATABASE_URL` with your Neon connection string:

```env
DATABASE_URL="postgresql://username:password@your-neon-host.neon.tech/neondb?sslmode=require"
```

### 4. Set Up the Database

Generate the Prisma client and run migrations:

```bash
npx prisma generate
npx prisma db push
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment on Vercel

### 1. Push to GitHub

Make sure your code is pushed to GitHub.

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./`
5. Add Environment Variables:
   - `DATABASE_URL`: Your Neon Postgres connection string
6. Click "Deploy"

### 3. Set Up Neon Database

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string (PostgreSQL format)
4. Add it as `DATABASE_URL` in your Vercel project settings

### 4. Run Migrations on Production

After deployment, you can run migrations using Vercel CLI or by adding a build command:

```bash
# Option 1: Add to package.json scripts
"postinstall": "prisma generate",
"build": "prisma db push && next build"
```

## Project Structure

```
crmcampus/
├── app/
│   ├── add/
│   │   └── page.tsx          # Add contact page
│   ├── edit/
│   │   └── [id]/
│   │       ├── page.tsx      # Edit contact page
│   │       └── not-found.tsx # 404 for missing contacts
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with navigation
│   └── page.tsx              # Dashboard page
├── components/
│   ├── ContactForm.tsx       # Reusable form component
│   ├── ContactTable.tsx      # Contacts table with actions
│   ├── DeleteButton.tsx      # Delete button with confirmation
│   └── SearchBar.tsx         # Search input component
├── lib/
│   ├── actions.ts            # Server actions for CRUD
│   ├── db.ts                 # Prisma client singleton
│   └── validations.ts        # Zod validation schemas
├── prisma/
│   └── schema.prisma         # Database schema
├── .env.example              # Environment template
└── README.md                 # This file
```

## Database Schema

```prisma
model Contact {
  id        String   @id @default(uuid())
  name      String
  phone     String
  email     String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma studio` | Open Prisma Studio (database GUI) |
| `npx prisma db push` | Push schema changes to database |
| `npx prisma generate` | Generate Prisma client |

## License

MIT License - feel free to use this project for learning or commercial purposes.
