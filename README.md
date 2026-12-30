# Princetagram

[Live Demo](https://princetagram.netlify.app/)

## Overview

Princetagram is a full-stack social media app. Users can create an account, add others as friends and create, like and comment on posts.
Authentication is handled by Passport and JWT. The backend is managed using Node.js and Express, with a PostgreSQL database managed via Prisma ORM. The frontend is React.
Routes were tested with Postman.

## Demo Credentials

If you want to test the app without registering a new account:
* Username: Guest
* Password: 123


## Tech Stack

* Frontend: React, JavaScript (ES6+), HTML5, CSS3 (deployed on Netlify)
* Backend: Node.js, Express, REST API
* Database & ORM: PostgreSQL, Prisma ORM
* Authentication & Security: Passport.js / JWT, bcrypt password hashing, server-side input validation
* Testing & Tooling: Postman (API & edge-case testing), Git, GitHub


## Key Features & Engineering Highlights

* Authentication & Protected Routes: Secure user registration and login using Passport.js / JWT with hashed passwords and route-level authorisation checks.
* Relational Data Modelling: Structured multi-table PostgreSQL schema in Prisma ORM handling users, friend requests/follows, posts, likes, and comments with referential integrity.
* Data Validation & Error Handling: Implemented strict server-side payload validation and structured HTTP status responses so invalid requests fail safely without corrupting database state.
* Responsive UI: Built a clean, mobile-friendly React interface with dynamic feed updates and clear loading/error states.


## Local Setup

1. Clone the repository:
```bash
git clone https://github.com/BamideleAdewuyi/Princetagram.git
cd Princetagram
```

2. Install dependencies (backend & frontend):
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the root (or backend) directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
JWT_SECRET="your_secret_key"
PORT=3000
```

4. Run database migrations and start the development servers
```bash
npx prisma migrate dev
npm run dev
```