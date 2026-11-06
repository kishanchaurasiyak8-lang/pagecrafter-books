export type Format = "Paperback" | "Hardcover" | "eBook";
export type Category = "Fiction" | "Non-Fiction" | "Tech" | "Academic" | "Classics";

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  authorBio: string;
  category: Category;
  format: Format;
  price: number; // USD
  rating: number;
  ratingCount: number;
  popularity: number;
  publishedAt: string;
  inStock: boolean;
  isbn: string;
  pages: number;
  language: string;
  publisher: string;
  synopsis: string;
  sample: string;
  cover: { from: string; to: string; ink: string };
  reviews: Review[];
}

export const CATEGORIES: Category[] = ["Fiction", "Non-Fiction", "Tech", "Academic", "Classics"];

const r = (name: string, rating: number, text: string, date: string): Review => ({ name, rating, text, date });

const covers = [
  { from: "oklch(0.35 0.06 155)", to: "oklch(0.22 0.04 160)", ink: "oklch(0.92 0.06 85)" },
  { from: "oklch(0.72 0.14 65)", to: "oklch(0.55 0.15 45)", ink: "oklch(0.2 0.03 250)" },
  { from: "oklch(0.3 0.03 250)", to: "oklch(0.18 0.02 250)", ink: "oklch(0.8 0.14 75)" },
  { from: "oklch(0.88 0.03 85)", to: "oklch(0.78 0.05 80)", ink: "oklch(0.25 0.03 250)" },
  { from: "oklch(0.45 0.12 25)", to: "oklch(0.3 0.09 20)", ink: "oklch(0.95 0.02 85)" },
  { from: "oklch(0.5 0.08 230)", to: "oklch(0.32 0.06 240)", ink: "oklch(0.95 0.02 85)" },
];

const base: Omit<Book, "cover" | "reviews" | "authorBio" | "sample" | "publisher" | "language">[] = [
  { id: "the-quiet-orchard", title: "The Quiet Orchard", author: "Mira Ellison", category: "Fiction", format: "Hardcover", price: 26.99, rating: 4.7, ratingCount: 1842, popularity: 98, publishedAt: "2026-09-12", inStock: true, isbn: "978-1-4028-9462-6", pages: 384, synopsis: "In a fading hillside village, three generations of women tend an orchard that seems to remember everything. When a stranger arrives with a deed and a secret, the family must decide what is worth keeping — and what must finally be let go." },
  { id: "signal-and-silence", title: "Signal & Silence", author: "Dev Raman", category: "Tech", format: "Paperback", price: 39.5, rating: 4.5, ratingCount: 612, popularity: 81, publishedAt: "2026-06-03", inStock: true, isbn: "978-0-13-468599-1", pages: 452, synopsis: "A practical, beautifully argued field guide to building calm software systems — observability, backpressure and the art of doing less." },
  { id: "salt-roads", title: "Salt Roads", author: "Amara Okafor", category: "Non-Fiction", format: "Hardcover", price: 32.0, rating: 4.8, ratingCount: 2231, popularity: 95, publishedAt: "2025-11-18", inStock: true, isbn: "978-0-525-55360-5", pages: 336, synopsis: "A sweeping history of the trade routes that seasoned civilizations, told through the merchants, sailors and cooks who carried salt across continents." },
  { id: "pride-and-prejudice", title: "Pride and Prejudice", author: "Jane Austen", category: "Classics", format: "Paperback", price: 9.99, rating: 4.6, ratingCount: 9812, popularity: 90, publishedAt: "1813-01-28", inStock: true, isbn: "978-0-14-143951-8", pages: 432, synopsis: "Elizabeth Bennet's wit meets Mr. Darcy's pride in Austen's sparkling comedy of manners, first impressions and second chances." },
  { id: "linear-thinking", title: "Linear Thinking", author: "Prof. Hana Sato", category: "Academic", format: "Hardcover", price: 74.0, rating: 4.3, ratingCount: 288, popularity: 52, publishedAt: "2024-08-01", inStock: false, isbn: "978-1-108-47071-2", pages: 612, synopsis: "A rigorous yet approachable introduction to linear algebra with applications in data science, physics and economics." },
  { id: "ember-tide", title: "Ember Tide", author: "Lucas Varga", category: "Fiction", format: "eBook", price: 12.99, rating: 4.2, ratingCount: 744, popularity: 70, publishedAt: "2026-03-22", inStock: true, isbn: "978-1-250-81432-0", pages: 298, synopsis: "A lighthouse keeper's daughter discovers the sea is burning from below in this taut, atmospheric thriller." },
  { id: "the-small-habit", title: "The Small Habit", author: "Nora Whitfield", category: "Non-Fiction", format: "Paperback", price: 18.0, rating: 4.4, ratingCount: 3120, popularity: 88, publishedAt: "2025-02-14", inStock: true, isbn: "978-0-7352-1129-2", pages: 256, synopsis: "Why tiny, repeated actions shape our lives more than grand resolutions — and how to design days you actually enjoy." },
  { id: "rust-in-practice", title: "Rust in Practice", author: "Ingrid Holm", category: "Tech", format: "eBook", price: 29.0, rating: 4.9, ratingCount: 1004, popularity: 84, publishedAt: "2026-07-30", inStock: true, isbn: "978-1-7185-0310-6", pages: 520, synopsis: "From ownership to async runtimes: production patterns for writing fast, fearless Rust." },
  { id: "moby-dick", title: "Moby-Dick", author: "Herman Melville", category: "Classics", format: "Hardcover", price: 22.5, rating: 4.1, ratingCount: 5402, popularity: 66, publishedAt: "1851-10-18", inStock: true, isbn: "978-0-14-243724-7", pages: 720, synopsis: "Captain Ahab's obsessive hunt for the white whale — an epic of the sea, of madness and of the limits of human will." },
  { id: "cognition-a-primer", title: "Cognition: A Primer", author: "Dr. Elena Marsh", category: "Academic", format: "Paperback", price: 48.0, rating: 4.0, ratingCount: 190, popularity: 40, publishedAt: "2025-09-09", inStock: true, isbn: "978-0-19-882472-1", pages: 408, synopsis: "A clear survey of how we perceive, remember and decide, built around landmark experiments in cognitive science." },
  { id: "northern-lights-cafe", title: "Northern Lights Café", author: "Sofie Lund", category: "Fiction", format: "Paperback", price: 16.99, rating: 4.5, ratingCount: 1530, popularity: 79, publishedAt: "2026-10-01", inStock: true, isbn: "978-0-06-308712-4", pages: 342, synopsis: "A cozy, bittersweet story of a café at the edge of the Arctic and the strangers who find their way there each winter." },
  { id: "design-of-cities", title: "The Design of Cities", author: "Marco Bellini", category: "Non-Fiction", format: "Hardcover", price: 44.0, rating: 4.6, ratingCount: 402, popularity: 58, publishedAt: "2024-04-17", inStock: false, isbn: "978-0-14-004236-4", pages: 368, synopsis: "How streets, squares and skylines shape the way we live — a richly illustrated tour of urban design through the ages." },
];

export const BOOKS: Book[] = base.map((b, i) => ({
  ...b,
  cover: covers[i % covers.length]!,
  language: "English",
  publisher: ["Hollow Press", "Northbound Books", "Lantern & Co."][i % 3]!,
  authorBio: `${b.author} is an award-winning writer whose work has been translated into more than a dozen languages. They live between the city and the coast, and are currently at work on their next book.`,
  sample: `${b.synopsis}\n\nChapter One\n\nThe morning arrived the way it always did here — slowly, as if asking permission. Light pooled at the edges of things before it dared to cross the floor. I remember thinking that if I stayed very still, the day might forget about me entirely.\n\nIt did not. Days rarely do.`,
  reviews: [
    r("Priya S.", 5, "Couldn't put it down. Beautifully written and paced.", "2026-10-02"),
    r("Tom W.", 4, "Thoughtful and rich — a few slow chapters, but worth it.", "2026-09-14"),
    r("Ana L.", 5, "Already bought a second copy for a friend.", "2026-08-21"),
  ],
}));

export const BOOK_OF_THE_WEEK_ID = "the-quiet-orchard";
