import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import books from "../data/books.json";

function BookList() {
    return (
        <div className="book_list">
            {/* New Book Button - First row, first column only */}
            <div className="new_book_button">
                <div className="new_book_text">New</div>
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
