# Library Management System

A backend library management application built with NestJS, Prisma ORM and PostgreSQL.

## Technologies

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Node.js

## Database Setup

1. Install Node.js and PostgreSQL.
2. Navigate to the `api` directory.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create an `.env` file in the `api` directory and configure your PostgreSQL connection:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
   ```

5. Apply database migrations:

   ```bash
   npx prisma migrate dev
   ```

6. Seed the database:

   ```bash
   npx prisma db seed
   ```

7. Start the development server:

   ```bash
   npm run start:dev
   ```

## Database Models

### User
Stores library users, their email addresses and assigned roles.

### Role
Defines two user roles:
- PATRON
- LIBRARIAN

### Genre
Stores book genres using unique names and slugs.

### Book
Stores book information, including title, author, ISBN, total copies, available copies and genre reference.

### Review
Stores user ratings and optional comments about books. Each user can submit one review per book.

## Schema Decisions

The database uses relational modelling to represent the relationship between books and genres.

The `Book` model contains a `genreId` foreign key that references the `Genre` model. Each genre can be associated with multiple books, while each book references one genre.

This design avoids duplicating genre information in every book record. If a genre name changes, it can be updated once in the `Genre` table. The foreign key also maintains referential integrity between books and their genres.

The `Review` model references both `Book` and `User` through foreign keys. A composite unique constraint on `bookId` and `userId` prevents a user from reviewing the same book more than once.

## Relational and Document Database Modelling

In relational databases such as PostgreSQL, related data is commonly stored in separate tables and connected using foreign keys. Prisma represents these relationships through models and relation fields.

In document databases, related information may instead be embedded within documents or referenced between collections. The appropriate approach depends on data access patterns, duplication requirements and consistency needs.