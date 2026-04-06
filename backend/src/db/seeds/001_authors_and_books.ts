import type { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  // Clear existing data
  await knex('books').del();
  await knex('authors').del();

  // Insert authors
  const authors = await knex('authors').insert([
    { first_name: 'Gabriel', last_name: 'Garcia Marquez', bio: 'Colombian novelist and Nobel Prize laureate, known for his magical realism. His works explore solitude, love, and the cyclical nature of history in Latin American settings.', birth_year: 1927, death_year: 2014, website: 'https://en.wikipedia.org/wiki/Gabriel_Garc%C3%ADa_M%C3%A1rquez' },
    { first_name: 'Ursula', last_name: 'Le Guin', bio: 'American author best known for her works of speculative fiction including The Left Hand of Darkness and the Earthsea series. A master of thoughtful, anthropological science fiction.', birth_year: 1929, death_year: 2018, website: 'https://www.ursulakleguin.com' },
    { first_name: 'Haruki', last_name: 'Murakami', bio: 'Japanese writer whose surreal and melancholic fiction blends mundane reality with fantastical elements. His novels often feature lonely protagonists, jazz music, and cats.', birth_year: 1949, death_year: null, website: 'https://www.harukimurakami.com' },
    { first_name: 'Chimamanda', last_name: 'Adichie', bio: 'Nigerian author whose novels and essays examine identity, immigration, and race. Her TED talk "The Danger of a Single Story" has been viewed over 30 million times.', birth_year: 1977, death_year: null, website: 'https://www.chimamanda.com' },
    { first_name: 'Jorge Luis', last_name: 'Borges', bio: 'Argentine short-story writer, essayist, and poet central to Spanish-language literature. Known for his labyrinthine stories exploring infinity, mirrors, and the nature of reality.', birth_year: 1899, death_year: 1986 },
    { first_name: 'Octavia', last_name: 'Butler', bio: 'Pioneering African American science fiction writer. Her work explores themes of power, race, gender, and what it means to be human through the lens of speculative fiction.', birth_year: 1947, death_year: 2006 },
    { first_name: 'Italo', last_name: 'Calvino', bio: 'Italian journalist and writer of short stories and novels. A postmodern master known for rich allegories combining fantasy, philosophy, and playful narrative structures.', birth_year: 1923, death_year: 1985 },
    { first_name: 'Toni', last_name: 'Morrison', bio: 'American novelist and Nobel Prize winner. Her powerful novels explored African American identity, history, and culture with poetic language and mythic imagination.', birth_year: 1931, death_year: 2019 },
    { first_name: 'Fyodor', last_name: 'Dostoevsky', bio: 'Russian novelist and philosopher whose psychological depth influenced existentialism and modern literature. Known for exploring the darkest corners of the human psyche.', birth_year: 1821, death_year: 1881 },
    { first_name: 'Virginia', last_name: 'Woolf', bio: 'English writer considered one of the foremost modernists. Pioneered the use of stream of consciousness as a narrative device and was a central figure in the Bloomsbury Group.', birth_year: 1882, death_year: 1941 },
    { first_name: 'Franz', last_name: 'Kafka', bio: 'German-speaking Bohemian novelist known for his surreal, nightmarish narratives exploring alienation, bureaucracy, and existential anxiety. His works gave rise to the term "Kafkaesque."', birth_year: 1883, death_year: 1924 },
    { first_name: 'Margaret', last_name: 'Atwood', bio: 'Canadian poet and novelist whose dystopian and speculative works have earned her numerous awards. Known for sharp social commentary and vivid prose.', birth_year: 1939, death_year: null, website: 'https://margaretatwood.ca' },
  ]).returning('id');

  const authorIds = authors.map((a: any) => a.id);

  // Insert books
  await knex('books').insert([
    // Garcia Marquez
    { title: 'One Hundred Years of Solitude', author_id: authorIds[0], isbn: '9780060883287', genre: 'Fiction', published_year: 1967, page_count: 417, language: 'es', rating: 4.5, read_status: 'read', description: 'The multi-generational story of the Buendía family in the fictional town of Macondo.' },
    { title: 'Love in the Time of Cholera', author_id: authorIds[0], isbn: '9780307389732', genre: 'Romance', published_year: 1985, page_count: 348, language: 'es', rating: 4.0, read_status: 'read', description: 'An exploration of love across five decades through the story of Florentino Ariza and Fermina Daza.' },
    { title: 'Chronicle of a Death Foretold', author_id: authorIds[0], isbn: '9781400034710', genre: 'Fiction', published_year: 1981, page_count: 120, language: 'es', rating: 4.0, read_status: 'reading' },

    // Le Guin
    { title: 'The Left Hand of Darkness', author_id: authorIds[1], isbn: '9780441478125', genre: 'Science Fiction', published_year: 1969, page_count: 304, language: 'en', rating: 4.5, read_status: 'read', description: 'A tale of political intrigue and gender on a planet where inhabitants are ambisexual.' },
    { title: 'A Wizard of Earthsea', author_id: authorIds[1], isbn: '9780547722023', genre: 'Fantasy', published_year: 1968, page_count: 183, language: 'en', rating: 4.0, read_status: 'read' },
    { title: 'The Dispossessed', author_id: authorIds[1], isbn: '9780061054884', genre: 'Science Fiction', published_year: 1974, page_count: 387, language: 'en', rating: 5.0, read_status: 'read', description: 'A physicist from an anarchist society visits the capitalist world, questioning both systems.' },

    // Murakami
    { title: 'Norwegian Wood', author_id: authorIds[2], isbn: '9780375704024', genre: 'Fiction', published_year: 1987, page_count: 296, language: 'ja', rating: 4.0, read_status: 'read' },
    { title: 'Kafka on the Shore', author_id: authorIds[2], isbn: '9781400079278', genre: 'Fiction', published_year: 2002, page_count: 467, language: 'ja', rating: 4.5, read_status: 'reading', description: 'Two intertwining narratives about a teenage runaway and an old man who can talk to cats.' },
    { title: '1Q84', author_id: authorIds[2], isbn: '9780307476463', genre: 'Fiction', published_year: 2009, page_count: 1157, language: 'ja', rating: 3.5, read_status: 'unread' },
    { title: 'The Wind-Up Bird Chronicle', author_id: authorIds[2], isbn: '9780679775430', genre: 'Fiction', published_year: 1994, page_count: 607, language: 'ja', rating: 4.5, read_status: 'read' },

    // Adichie
    { title: 'Americanah', author_id: authorIds[3], isbn: '9780307455925', genre: 'Fiction', published_year: 2013, page_count: 477, language: 'en', rating: 4.5, read_status: 'read', description: 'A young Nigerian woman navigates race and identity during her time in America.' },
    { title: 'Half of a Yellow Sun', author_id: authorIds[3], isbn: '9781400095209', genre: 'History', published_year: 2006, page_count: 435, language: 'en', rating: 4.5, read_status: 'reading' },
    { title: 'Purple Hibiscus', author_id: authorIds[3], isbn: '9781616202415', genre: 'Fiction', published_year: 2003, page_count: 307, language: 'en', rating: 4.0, read_status: 'unread' },

    // Borges
    { title: 'Ficciones', author_id: authorIds[4], isbn: '9780802130303', genre: 'Fiction', published_year: 1944, page_count: 174, language: 'es', rating: 5.0, read_status: 'read', description: 'A collection of philosophical short stories exploring labyrinths, infinite libraries, and alternate realities.' },
    { title: 'The Aleph', author_id: authorIds[4], isbn: '9780142437889', genre: 'Fiction', published_year: 1949, page_count: 192, language: 'es', rating: 4.5, read_status: 'read' },

    // Butler
    { title: 'Kindred', author_id: authorIds[5], isbn: '9780807083697', genre: 'Science Fiction', published_year: 1979, page_count: 264, language: 'en', rating: 4.5, read_status: 'read', description: 'A modern Black woman is pulled back in time to the antebellum South.' },
    { title: 'Parable of the Sower', author_id: authorIds[5], isbn: '9781538732182', genre: 'Science Fiction', published_year: 1993, page_count: 345, language: 'en', rating: 4.0, read_status: 'unread' },
    { title: 'Bloodchild', author_id: authorIds[5], isbn: '9781583226988', genre: 'Science Fiction', published_year: 1995, page_count: 214, language: 'en', rating: 4.0, read_status: 'unread' },

    // Calvino
    { title: 'If on a winter\'s night a traveler', author_id: authorIds[6], isbn: '9780156439619', genre: 'Fiction', published_year: 1979, page_count: 260, language: 'it', rating: 4.5, read_status: 'read' },
    { title: 'Invisible Cities', author_id: authorIds[6], isbn: '9780156453806', genre: 'Fiction', published_year: 1972, page_count: 165, language: 'it', rating: 5.0, read_status: 'read', description: 'Marco Polo describes 55 imaginary cities to Kublai Khan, each a meditation on urban life.' },
    { title: 'Cosmicomics', author_id: authorIds[6], isbn: '9780156226004', genre: 'Science Fiction', published_year: 1965, page_count: 153, language: 'it', rating: 4.0, read_status: 'reading' },

    // Morrison
    { title: 'Beloved', author_id: authorIds[7], isbn: '9781400033416', genre: 'Fiction', published_year: 1987, page_count: 324, language: 'en', rating: 5.0, read_status: 'read', description: 'A formerly enslaved woman is haunted by the ghost of her dead daughter in post-Civil War Ohio.' },
    { title: 'Song of Solomon', author_id: authorIds[7], isbn: '9781400033423', genre: 'Fiction', published_year: 1977, page_count: 337, language: 'en', rating: 4.5, read_status: 'read' },
    { title: 'The Bluest Eye', author_id: authorIds[7], isbn: '9780307278463', genre: 'Fiction', published_year: 1970, page_count: 206, language: 'en', rating: 4.0, read_status: 'unread' },

    // Dostoevsky
    { title: 'The Brothers Karamazov', author_id: authorIds[8], isbn: '9780374528379', genre: 'Fiction', published_year: 1880, page_count: 796, language: 'ru', rating: 5.0, read_status: 'read', description: 'A profound exploration of faith, doubt, morality, and free will through four brothers.' },
    { title: 'Crime and Punishment', author_id: authorIds[8], isbn: '9780486415871', genre: 'Fiction', published_year: 1866, page_count: 430, language: 'ru', rating: 4.5, read_status: 'read' },
    { title: 'Notes from Underground', author_id: authorIds[8], isbn: '9780679734529', genre: 'Philosophy', published_year: 1864, page_count: 136, language: 'ru', rating: 4.0, read_status: 'reading' },

    // Woolf
    { title: 'Mrs Dalloway', author_id: authorIds[9], isbn: '9780156628709', genre: 'Fiction', published_year: 1925, page_count: 194, language: 'en', rating: 4.0, read_status: 'read' },
    { title: 'To the Lighthouse', author_id: authorIds[9], isbn: '9780156907392', genre: 'Fiction', published_year: 1927, page_count: 209, language: 'en', rating: 4.5, read_status: 'unread' },

    // Kafka
    { title: 'The Trial', author_id: authorIds[10], isbn: '9780805209990', genre: 'Fiction', published_year: 1925, page_count: 255, language: 'de', rating: 4.5, read_status: 'read' },
    { title: 'The Metamorphosis', author_id: authorIds[10], isbn: '9780553213690', genre: 'Fiction', published_year: 1915, page_count: 55, language: 'de', rating: 4.5, read_status: 'read', description: 'Gregor Samsa wakes one morning to find himself transformed into a giant insect.' },

    // Atwood
    { title: 'The Handmaid\'s Tale', author_id: authorIds[11], isbn: '9780385490818', genre: 'Science Fiction', published_year: 1985, page_count: 311, language: 'en', rating: 4.5, read_status: 'read', description: 'A dystopian novel set in a totalitarian theocracy where women are subjugated.' },
    { title: 'Oryx and Crake', author_id: authorIds[11], isbn: '9780385721677', genre: 'Science Fiction', published_year: 2003, page_count: 374, language: 'en', rating: 4.0, read_status: 'unread' },
    { title: 'The Blind Assassin', author_id: authorIds[11], isbn: '9780385720953', genre: 'Fiction', published_year: 2000, page_count: 521, language: 'en', rating: 4.0, read_status: 'unread' },
  ]);
}
