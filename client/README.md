# Library Management System – Frontend

## Project Overview

The Library Management System frontend is a React application built with Vite. It connects to a NestJS backend API to allow users to browse the library catalogue, search for books, filter by genre, and view individual book details.

## Technologies Used

- React
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- JavaScript

## Features

- **Book Catalogue:** Displays available books in a responsive grid.
- **Book Search:** Search for books by title or author.
- **Genre Filtering:** Filter the catalogue by book genre.
- **Book Details:** View individual book information, including title, author, ISBN, genre, and copy availability.
- **Loading States:** Displays feedback while book data is being retrieved.
- **Error Handling:** Displays messages when API requests fail.
- **Empty States:** Informs users when no books match their search or filters.
- **Debounced Search:** Waits briefly after typing before sending a search request.

## Project Structure

```text
client/
├── public/
├── src/
│   ├── api/
│   │   └── axios.js
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── BookGrid.jsx
│   │   └── SearchBar.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── BookDetail.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── package.json
└── vite.config.js
```

## Installation and Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API URL

Create a `.env` file in the client directory and add:

```env
VITE_API_URL=http://localhost:3000
```

### 3. Start the development server

Ensure that the NestJS backend is running on port 3000.

Then run:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Available Routes

| Route | Description |
|---|---|
| `/` | Displays the book catalogue, search and genre filters. |
| `/books/:id` | Displays details for an individual book. |

## API Integration

The frontend communicates with the NestJS backend using Axios.

The main endpoints used are:

- `GET /books` – Retrieves books, with search and genre filter parameters.
- `GET /genres` – Retrieves available book genres.
- `GET /books/:id` – Retrieves details for an individual book.

## Production Build

To create an optimized production build, run:

```bash
npm run build
```

The generated production files are saved in the `dist` directory.

## Project Purpose

This frontend forms the user-facing catalogue interface of the Library Management System. It connects to the backend to retrieve and display book and genre information.