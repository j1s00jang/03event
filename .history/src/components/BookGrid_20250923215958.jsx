import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import books from "../data/books.json";

function BookGrid() {
    return (
        <div className="book_list">
            <NewBookButton />
            {/* data from books.json */}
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

export default BookGrid;
