import React from 'react'
import HeroSection from "@/components/HeroSection";
import BookCard from "@/components/BookCard";
import SearchBar from "@/components/SearchBar";
import {getAllBooks} from "@/lib/actions/book.actions";

const Page = async ({ searchParams }: { searchParams: Promise<{ q?: string }> }) => {
    const { q } = await searchParams;
    const bookResults = await getAllBooks(q);
    const books = bookResults.success ? bookResults.data ?? [] : []

  return (
    <main className="wrapper container">
      <HeroSection />

      <div className="library-filter-bar">
        <h2 className="section-title">Your Books</h2>
        <SearchBar />
      </div>

      {books.length > 0 ? (
        <div className="library-books-grid">
          {books.map((book) => (
            <BookCard key={book._id} title={book.title}
              author={book.author} coverURL={book.coverURL}
              slug={book.slug} />
          ))}
        </div>
      ) : (
        <div className="library-empty-card">
          <p className="text-center text-[var(--text-secondary)] text-lg font-medium">
            {q ? `No books found for "${q}"` : "No books yet. Add your first book!"}
          </p>
        </div>
      )}
    </main>
  )
}

export default Page