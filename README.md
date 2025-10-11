# Cocktail & Ingredients API

A RESTful API built with **NestJS** for managing cocktails and their ingredients. This API allows users to create, read, update, and delete both cocktails and ingredients, as well as manage cocktail compositions.

---

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Database design](#database-design)

---

## Features

- **Ingredients Management:** Create, read, update, delete ingredients.
- **Cocktails Management:** Create, read, update, delete cocktails.
- **Cocktail Composition:** Add, remove, and update ingredients within a cocktail.
- **Filtering:** Retrieve cocktails or ingredients based on filters.
- **Swagger Integration:** API documentation available through Swagger.
- Automatilcy checks if ingredient/cocktail is alcoholic by percentage.

---

## Technologies

- [NestJS](https://nestjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma ORM](https://www.prisma.io/)
- [Swagger](https://swagger.io/)

---

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd <repository-folder>
```

2.Install dependencies:

```bash
npm install
```

3.Configure your database connection in .env.

```bash
DATABASE_URL="postgresql://username:password@localhost:5432/koktajlownik"
```

4.Setup database:

```bash
npx prisma generate

npx prisma migrate dev

npx prisma db seed
```

5.Start the development server:

```bash
npm run start:dev
```

6.Access API documentation at: http://localhost:5000/api (Swagger UI)

## Database design

![alt text](./database-setup.png)
