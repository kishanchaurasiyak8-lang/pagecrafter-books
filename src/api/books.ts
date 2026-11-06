import { BOOKS, BOOK_OF_THE_WEEK_ID, type Book } from "@/data/books";
import { apiFetch, hasBackend } from "./client";

export async function getBooks(): Promise<Book[]> {
  if (hasBackend()) return apiFetch<Book[]>("/books");
  return BOOKS;
}

export async function getBook(id: string): Promise<Book | null> {
  if (hasBackend()) return apiFetch<Book>(`/books/${encodeURIComponent(id)}`);
  return BOOKS.find((b) => b.id === id) ?? null;
}

export async function getBookOfTheWeek(): Promise<Book> {
  if (hasBackend()) return apiFetch<Book>("/books/featured");
  return BOOKS.find((b) => b.id === BOOK_OF_THE_WEEK_ID)!;
}

export async function searchBooks(q: string): Promise<Book[]> {
  if (hasBackend()) return apiFetch<Book[]>(`/books?q=${encodeURIComponent(q)}`);
  const s = q.trim().toLowerCase();
  if (!s) return [];
  return BOOKS.filter((b) => b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s));
}
