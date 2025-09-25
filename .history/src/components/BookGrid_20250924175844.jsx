import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";

function BookGrid({ books, removeBook }) {
    return (
        <div className="book_list">
            <NewBookButton />
            {/* data from books prop */}
            {books.map((book, index) => (
                <BookCard
                    key={index}
                    id="book_card_container_primary"
                    {...book}
                    index={index}
                    removeBook={removeBook}
                />
            ))}
        </div>
    );
}

export default BookGrid;
