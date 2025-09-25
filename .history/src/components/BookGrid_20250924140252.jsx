import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import books from "../data/books.json";
import RemoveBtn from "./Remove";

function BookGrid() {
    return (
        <div className="book_list">
            <NewBookButton />
            {/* data from books.json */}
            {books.map((book, index) => (
                <BookCard
                    id="book_card_container_primary"
                    key={index}
                    {...book}
                    index={index}
                />
            ))}
        </div>
    );
}

export default BookGrid;
