/* Shared book data matching the seed. Used by Dashboard + Books pages until the backend books API is wired. */

export interface ShelfBook {
  id: number;
  title: string;
  author: string;
  genre: string;
  year: number | null;
  pages: number;
  rating: number;
  status: 'read' | 'reading' | 'unread';
  language: string;
  isbn: string;
  description?: string;
}

export const spineColors = [
  '#8b5e3c', '#2d6a4f', '#c0753a', '#6b4226', '#4a7c59',
  '#8e4b2c', '#3d5a3a', '#a0652e', '#5c3d2a', '#7a9a6b',
];

export const langNames: Record<string, string> = {
  en: 'English', es: 'Spanish', ja: 'Japanese', it: 'Italian', ru: 'Russian', de: 'German',
};

export const statusConfig: Record<string, { label: string; color: string }> = {
  read: { label: 'Read', color: '#2d6a4f' },
  reading: { label: 'Reading', color: '#c0753a' },
  unread: { label: 'To Read', color: '#a89f91' },
};

export const allBooks: ShelfBook[] = [
  { id: 1, title: 'One Hundred Years of Solitude', author: 'Gabriel Garcia Marquez', genre: 'Fiction', year: 1967, pages: 417, rating: 4.5, status: 'read', language: 'es', isbn: '9780060883287', description: 'The multi-generational story of the Buendía family in the fictional town of Macondo.' },
  { id: 2, title: 'Love in the Time of Cholera', author: 'Gabriel Garcia Marquez', genre: 'Romance', year: 1985, pages: 348, rating: 4.0, status: 'read', language: 'es', isbn: '9780307389732', description: 'An exploration of love across five decades.' },
  { id: 3, title: 'Chronicle of a Death Foretold', author: 'Gabriel Garcia Marquez', genre: 'Fiction', year: 1981, pages: 120, rating: 4.0, status: 'reading', language: 'es', isbn: '9781400034710' },
  { id: 4, title: 'The Left Hand of Darkness', author: 'Ursula Le Guin', genre: 'Science Fiction', year: 1969, pages: 304, rating: 4.5, status: 'read', language: 'en', isbn: '9780441478125', description: 'A tale of political intrigue and gender on a planet where inhabitants are ambisexual.' },
  { id: 5, title: 'A Wizard of Earthsea', author: 'Ursula Le Guin', genre: 'Fantasy', year: 1968, pages: 183, rating: 4.0, status: 'read', language: 'en', isbn: '9780547722023' },
  { id: 6, title: 'The Dispossessed', author: 'Ursula Le Guin', genre: 'Science Fiction', year: 1974, pages: 387, rating: 5.0, status: 'read', language: 'en', isbn: '9780061054884', description: 'A physicist from an anarchist society visits the capitalist world.' },
  { id: 7, title: 'Norwegian Wood', author: 'Haruki Murakami', genre: 'Fiction', year: 1987, pages: 296, rating: 4.0, status: 'read', language: 'ja', isbn: '9780375704024' },
  { id: 8, title: 'Kafka on the Shore', author: 'Haruki Murakami', genre: 'Fiction', year: 2002, pages: 467, rating: 4.5, status: 'reading', language: 'ja', isbn: '9781400079278', description: 'Two intertwining narratives about a teenage runaway and an old man who can talk to cats.' },
  { id: 9, title: '1Q84', author: 'Haruki Murakami', genre: 'Fiction', year: 2009, pages: 1157, rating: 3.5, status: 'unread', language: 'ja', isbn: '9780307476463' },
  { id: 10, title: 'The Wind-Up Bird Chronicle', author: 'Haruki Murakami', genre: 'Fiction', year: 1994, pages: 607, rating: 4.5, status: 'read', language: 'ja', isbn: '9780679775430' },
  { id: 11, title: 'Americanah', author: 'Chimamanda Adichie', genre: 'Fiction', year: 2013, pages: 477, rating: 4.5, status: 'read', language: 'en', isbn: '9780307455925', description: 'A young Nigerian woman navigates race and identity in America.' },
  { id: 12, title: 'Half of a Yellow Sun', author: 'Chimamanda Adichie', genre: 'History', year: 2006, pages: 435, rating: 4.5, status: 'reading', language: 'en', isbn: '9781400095209' },
  { id: 13, title: 'Purple Hibiscus', author: 'Chimamanda Adichie', genre: 'Fiction', year: 2003, pages: 307, rating: 4.0, status: 'unread', language: 'en', isbn: '9781616202415' },
  { id: 14, title: 'Ficciones', author: 'Jorge Luis Borges', genre: 'Fiction', year: 1944, pages: 174, rating: 5.0, status: 'read', language: 'es', isbn: '9780802130303', description: 'Philosophical short stories exploring labyrinths, infinite libraries, and alternate realities.' },
  { id: 15, title: 'The Aleph', author: 'Jorge Luis Borges', genre: 'Fiction', year: 1949, pages: 192, rating: 4.5, status: 'read', language: 'es', isbn: '9780142437889' },
  { id: 16, title: 'Kindred', author: 'Octavia Butler', genre: 'Science Fiction', year: 1979, pages: 264, rating: 4.5, status: 'read', language: 'en', isbn: '9780807083697', description: 'A modern Black woman is pulled back in time to the antebellum South.' },
  { id: 17, title: 'Parable of the Sower', author: 'Octavia Butler', genre: 'Science Fiction', year: 1993, pages: 345, rating: 4.0, status: 'unread', language: 'en', isbn: '9781538732182' },
  { id: 18, title: 'Bloodchild', author: 'Octavia Butler', genre: 'Science Fiction', year: 1995, pages: 214, rating: 4.0, status: 'unread', language: 'en', isbn: '9781583226988' },
  { id: 19, title: "If on a winter's night a traveler", author: 'Italo Calvino', genre: 'Fiction', year: 1979, pages: 260, rating: 4.5, status: 'read', language: 'it', isbn: '9780156439619' },
  { id: 20, title: 'Invisible Cities', author: 'Italo Calvino', genre: 'Fiction', year: 1972, pages: 165, rating: 5.0, status: 'read', language: 'it', isbn: '9780156453806', description: 'Marco Polo describes 55 imaginary cities to Kublai Khan.' },
  { id: 21, title: 'Cosmicomics', author: 'Italo Calvino', genre: 'Science Fiction', year: 1965, pages: 153, rating: 4.0, status: 'reading', language: 'it', isbn: '9780156226004' },
  { id: 22, title: 'Beloved', author: 'Toni Morrison', genre: 'Fiction', year: 1987, pages: 324, rating: 5.0, status: 'read', language: 'en', isbn: '9781400033416', description: 'A formerly enslaved woman is haunted by the ghost of her dead daughter.' },
  { id: 23, title: 'Song of Solomon', author: 'Toni Morrison', genre: 'Fiction', year: 1977, pages: 337, rating: 4.5, status: 'read', language: 'en', isbn: '9781400033423' },
  { id: 24, title: 'The Bluest Eye', author: 'Toni Morrison', genre: 'Fiction', year: 1970, pages: 206, rating: 4.0, status: 'unread', language: 'en', isbn: '9780307278463' },
  { id: 25, title: 'The Brothers Karamazov', author: 'Fyodor Dostoevsky', genre: 'Fiction', year: 1880, pages: 796, rating: 5.0, status: 'read', language: 'ru', isbn: '9780374528379', description: 'A profound exploration of faith, doubt, morality, and free will.' },
  { id: 26, title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', genre: 'Fiction', year: 1866, pages: 430, rating: 4.5, status: 'read', language: 'ru', isbn: '9780486415871' },
  { id: 27, title: 'Notes from Underground', author: 'Fyodor Dostoevsky', genre: 'Philosophy', year: 1864, pages: 136, rating: 4.0, status: 'reading', language: 'ru', isbn: '9780679734529' },
  { id: 28, title: 'Mrs Dalloway', author: 'Virginia Woolf', genre: 'Fiction', year: 1925, pages: 194, rating: 4.0, status: 'read', language: 'en', isbn: '9780156628709' },
  { id: 29, title: 'To the Lighthouse', author: 'Virginia Woolf', genre: 'Fiction', year: 1927, pages: 209, rating: 4.5, status: 'unread', language: 'en', isbn: '9780156907392' },
  { id: 30, title: 'The Trial', author: 'Franz Kafka', genre: 'Fiction', year: 1925, pages: 255, rating: 4.5, status: 'read', language: 'de', isbn: '9780805209990' },
  { id: 31, title: 'The Metamorphosis', author: 'Franz Kafka', genre: 'Fiction', year: 1915, pages: 55, rating: 4.5, status: 'read', language: 'de', isbn: '9780553213690', description: 'Gregor Samsa wakes to find himself transformed into a giant insect.' },
  { id: 32, title: "The Handmaid's Tale", author: 'Margaret Atwood', genre: 'Science Fiction', year: 1985, pages: 311, rating: 4.5, status: 'read', language: 'en', isbn: '9780385490818', description: 'A dystopian novel set in a totalitarian theocracy.' },
  { id: 33, title: 'Oryx and Crake', author: 'Margaret Atwood', genre: 'Science Fiction', year: 2003, pages: 374, rating: 4.0, status: 'unread', language: 'en', isbn: '9780385721677' },
  { id: 34, title: 'The Blind Assassin', author: 'Margaret Atwood', genre: 'Fiction', year: 2000, pages: 521, rating: 4.0, status: 'unread', language: 'en', isbn: '9780385720953' },
];
