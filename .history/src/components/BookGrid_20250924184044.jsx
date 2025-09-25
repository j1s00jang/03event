import BookCard from "./BookCard";
import books from "../data/books.json";

function BookGrid() {
    return (
        <div className="book_list">
            {/* data from books.json */}
            {books.map((book, index) => (
                <BookCard
                    key={index}
                    id="book_card_container_primary"
                    {...book}
                    index={index}
                />
            ))}
        </div>
    );
}

export default BookGrid;
