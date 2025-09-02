import { useState } from "react";
import SearchBar from "./Components/SearchBar";
import BookList from "./Components/BookList";

function App() {
  const [books, setBooks] = useState([]); // ✅ default empty array
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = async (query) => {
    if (!query) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      console.log("API response:", data);

      if (data.docs && data.docs.length > 0) {
        const validBooks = data.docs.filter((b) => b && b.title);
        console.log("Valid books after fetch:", validBooks);
        setBooks(validBooks.slice(0, 20));
      } else {
        setBooks([]);
        setError("No books found.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Something went wrong. Try again!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        📚 Book Finder
      </h1>
      <SearchBar onSearch={fetchBooks} />
      {loading && <p className="text-center text-gray-500 mt-4">Loading...</p>}
      {error && <p className="text-center text-red-500 mt-4">{error}</p>}
      <BookList books={books} />
    </div>
  );
}

export default App;
