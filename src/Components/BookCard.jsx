function BookCard({ book }) {
  if (!book) return null;
  //   const coverId = book?.cover_i;

  function getCoverUrl(book, size = "M") {
    return book?.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-${size}.jpg`
      : "https://via.placeholder.com/150x200?text=No+Cover";
  }

  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center hover:shadow-lg transition">
      <img
        src={getCoverUrl(book, "s")}
        alt={book?.title || "no title"}
        className="w-32 h-44 object-cover rounded mb-3"
      />
      <h3 className="font-semibold text-lg text-center">
        {book.title || "untitled"}
      </h3>
      <p className="text-sm text-gray-600">
        {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
      </p>
      <p className="text-xs text-gray-500">
        First published: {book.first_publish_year || "N/A"}
      </p>
    </div>
  );
}

export default BookCard;
