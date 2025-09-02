import BookCard from "./BookCard";

function BookList({ books }) {
  if (!books || books.length === 0) {
    return null;
  }
  books.forEach((b, i) => {
    console.log(`📖 Raw book [${i}]:`, b);
  });

  const validBooks = books.filter((b, i) => {
    if (!b) {
      console.warn(`🚫 Skipping undefined book at index ${i}`);
      return false;
    }
    if (!b.title) {
      console.warn(`❌ Skipping book without title at index ${i}`, b);
      return false;
    }
    return true;
  });

  console.log("✅ Valid books after filtering:", validBooks);

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-6">
      {validBooks.map((book) => (
        <BookCard key={book.key || indexedDB} book={book} />
      ))}
    </div>
  );
}

export default BookList;
