# Mycelial Funguy - Fullstack Project

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, install the dependencies. This project uses `pnpm` as the package manager.

```bash
pnpm install
```

Next, set up your environment variables. Copy the `.env.example` file to a new file named `.env` and fill in the required values for your local environment.

```bash
cp .env.example .env
```

Then, set up the database:

```bash
pnpm run db:push
pnpm run db:seed
```

Finally, run the development server:

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
