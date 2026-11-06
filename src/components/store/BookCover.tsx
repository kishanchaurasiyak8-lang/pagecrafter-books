import type { Book } from "@/data/books";
import { cn } from "@/lib/utils";

export function BookCover({
  book,
  className,
  size = "md",
}: {
  book: Pick<Book, "title" | "author" | "cover">;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const { from, to, ink } = book.cover;
  return (
    <div
      className={cn("relative aspect-[2/3] overflow-hidden rounded-sm shadow-book", className)}
      style={{ background: `linear-gradient(155deg, ${from}, ${to})`, color: ink }}
      role="img"
      aria-label={`Cover of ${book.title}`}
    >
      <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-foreground/25 to-transparent" />
      <div className={cn("flex h-full flex-col justify-between", size === "sm" ? "p-2" : size === "lg" ? "p-8" : "p-2 sm:p-4")}>
        <div className="h-px w-8 bg-current opacity-60" />
        <div>
          <p className={cn("break-words font-serif font-semibold leading-tight", size === "sm" ? "text-[10px]" : size === "lg" ? "text-4xl" : "text-xs sm:text-lg")}>
            {book.title}
          </p>
          <p className={cn("mt-2 break-words uppercase opacity-80", size === "sm" ? "text-[6px]" : size === "lg" ? "text-sm" : "text-[7px] sm:text-[9px]")}>
            {book.author}
          </p>
        </div>
      </div>
    </div>
  );
}
