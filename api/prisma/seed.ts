
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const genres = [
    { name: 'Fiction', slug: 'fiction' },
    { name: 'Science', slug: 'science' },
    { name: 'History', slug: 'history' },
    { name: 'Technology', slug: 'technology' },
  ];

  const savedGenres = await Promise.all(
    genres.map((genre) =>
      prisma.genre.upsert({
        where: { slug: genre.slug },
        update: { name: genre.name },
        create: genre,
      }),
    ),
  );

  const genreIds = Object.fromEntries(
    savedGenres.map((genre) => [genre.slug, genre.id]),
  );

  const books = [
    { title: 'Things Fall Apart', author: 'Chinua Achebe', isbn: '9780385474542', genre: 'fiction' },
    { title: 'Half of a Yellow Sun', author: 'Chimamanda Ngozi Adichie', isbn: '9781400095209', genre: 'fiction' },
    { title: 'The River Between', author: 'Ngugi wa Thiong’o', isbn: '9780435905484', genre: 'fiction' },
    { title: 'Americanah', author: 'Chimamanda Ngozi Adichie', isbn: '9780307455925', genre: 'fiction' },
    { title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780062315007', genre: 'fiction' },

    { title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', genre: 'science' },
    { title: 'Cosmos', author: 'Carl Sagan', isbn: '9780345539434', genre: 'science' },
    { title: 'The Selfish Gene', author: 'Richard Dawkins', isbn: '9780198788607', genre: 'science' },
    { title: 'Silent Spring', author: 'Rachel Carson', isbn: '9780618249060', genre: 'science' },

    { title: 'The Guns of August', author: 'Barbara W. Tuchman', isbn: '9780345476098', genre: 'history' },
    { title: 'Long Walk to Freedom', author: 'Nelson Mandela', isbn: '9780316548182', genre: 'history' },
    { title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', genre: 'history' },

    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', genre: 'technology' },
    { title: 'The Innovators', author: 'Walter Isaacson', isbn: '9781476708706', genre: 'technology' },
    { title: 'Code', author: 'Charles Petzold', isbn: '9780735611313', genre: 'technology' },
    { title: 'The Pragmatic Programmer', author: 'David Thomas', isbn: '9780135957059', genre: 'technology' },
  ];

  for (const book of books) {
    const { genre, ...bookData } = book;

    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        ...bookData,
        genreId: genreIds[genre],
      },
      create: {
        ...bookData,
        genreId: genreIds[genre],
      },
    });
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
