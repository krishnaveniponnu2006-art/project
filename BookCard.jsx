const BookCard = ({
  title,
  author,
  genre,
  isbn,
  year,
  image,
  liked,
  available,
  onLike,
  onRent,
}) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4">

      <img src={image} alt={title} className="w-full h-60 object-cover rounded-md" />

      <h2 className="text-xl font-bold mt-3">{title}</h2>
      <p className="text-gray-700">Author: {author}</p>

      {/* ADD THESE LINES */}
      <p className="text-gray-700">Genre: {genre}</p>
      <p className="text-gray-700">ISBN: {isbn}</p>
      {year && <p className="text-gray-700">Year: {year}</p>}

      <div className="flex justify-between mt-4">
        <button onClick={onLike}>❤️</button>

        <button
          disabled={!available}
          onClick={onRent}
          className={`px-3 py-1 rounded ${
            available ? "bg-green-600 text-white" : "bg-gray-400"
          }`}
        >
          {available ? "Rent" : "Not Available"}
        </button>
      </div>
    </div>
  );
};

export default BookCard;
