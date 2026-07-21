# GadgetHub — Phase 1

A responsive Next.js e-commerce starter with a GadgetHub storefront, product/category pages, admin dashboard, product/category/inventory screens, PostgreSQL + Prisma schema, and seed data.

## Phase 1 included

- Responsive GadgetHub homepage
- Shop listing
- Category routes
- Product detail pages
- Admin dashboard
- Admin products page
- Admin categories page
- Admin inventory page
- Orders/customers/settings scaffolding
- PostgreSQL Prisma schema
- Seed script
- Development admin record
- Responsive Tailwind UI

> Phase 1 intentionally does **not** claim that cart, checkout, Razorpay, authentication sessions, or full CRUD forms are finished. Those belong to Phase 2 / subsequent implementation.

## Requirements

- Node.js 20+
- npm
- PostgreSQL 15+ (or a managed PostgreSQL database)

## Installation

1. Extract the project.
2. Open the project folder in VS Code or Codex.
3. Run:

```bash
npm install
```

4. Copy `.env.example` to `.env` and update `DATABASE_URL`.

Example:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/gadgethub?schema=public"
NEXT_PUBLIC_STORE_NAME="GadgetHub"
```

5. Generate Prisma client and create database tables:

```bash
npx prisma generate
npx prisma db push
```

6. Seed initial data:

```bash
npm run db:seed
```

7. Start:

```bash
npm run dev
```

Open `http://localhost:3000`.

Admin UI: `http://localhost:3000/admin`

## Important security note

The seed script creates a development-only admin record:

- Email: `admin@gadgethub.local`
- Password: `ChangeMe123!`

There is **no completed admin session/login implementation in Phase 1**, so `/admin` is currently an admin UI scaffold. Before deployment, implement authentication/authorization and change/remove the seed password.

## Next milestone

Phase 2 should implement:

- Authentication and protected admin routes
- Real product/category CRUD connected to Prisma
- Cart persistence
- Checkout
- Razorpay order creation and server-side signature verification
- Razorpay webhooks
- Orders/order items/payments
- Customer accounts
- Address management
- Inventory reservation/reduction
- Order status management

## GitHub

After testing locally:

```bash
git init
git add .
git commit -m "Build GadgetHub Phase 1"
git branch -M main
git remote add origin https://github.com/JibitBarik/Gadgethub.git
git push -u origin main
```

If the remote already contains commits, clone it first and copy these project files into the cloned repository rather than force-pushing.
