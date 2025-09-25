import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import books from "../data/books.json";

function BookGrid() {
    return (
        <div className="all_btn_grid">
            <div className="new_book_grid">
                <NewBookButton />
            </div>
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
        </div>
    );
}

export default BookGrid;
