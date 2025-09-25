import BookCard from "./BookCard";
import books from "../data/books.json";

function BookList() {
    return (
        <div className="book_list">
            {/* New Book Button - First row, first column only */}
            <div className="new_book_button">
                <span className="new_book_text">New</span>
            </div>

            {/* First row books (columns 2-6) */}
            {books.slice(0, 5).map((book, index) => (
                <div
                    key={index}
                    style={{
                        gridColumn: `${index + 2}`,
                        gridRow: "1",
                    }}
                >
                    <BookCard {...book} />
                </div>
            ))}

            {/* Second row and beyond books (columns 2-6 only) */}
            {books.slice(5).map((book, index) => (
                <div
                    key={index + 5}
                    style={{
                        gridColumn: `${(index % 5) + 2}`,
                        gridRow: `${Math.floor(index / 5) + 2}`,
                    }}
                >
                    <BookCard {...book} />
                </div>
            ))}
        </div>
    );
}

export default BookList;
