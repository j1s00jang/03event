import BookCard from "./BookCard";
import books from "../data/books.json";

function BookList() {
    return (
        <div className="book_list">
            {/* New Book Button - First row, first column only */}
            <div className="new_book_button">
                <span className="new_book_text">New</span>
            </div>

            {/* All books with index for grid positioning */}
            {books.map((book, index) => (
                <BookCard
                    key={index}
                    {...book}
                    index={index}
                />
            ))}
        </div>
    );
}

export default BookList;
