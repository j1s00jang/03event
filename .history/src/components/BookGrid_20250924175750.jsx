import BookCard from "./BookCard";
import NewBookButton from "./NewBookButton";
import books from "../data/books.json";

function BookGrid() {
    return (
        <div className="book_list">
            <NewBookButton />
            {/* data from books.json */}
            {books.map((book, index) => {
                const row = Math.floor(index / 5) + 1;
                const col = (index % 5) + 2; // New Book Button이 첫 번째 컬럼이므로 2부터 시작
                return (
                    <div 
                        key={index}
                        style={{
                            gridColumn: col,
                            gridRow: row
                        }}
                    >
                        <BookCard
                            id="book_card_container_primary"
                            {...book}
                            index={index}
                        />
                    </div>
                );
            })}
        </div>
    );
}

export default BookGrid;
