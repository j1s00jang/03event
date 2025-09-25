import BookCard from "./BookCard";
import books from "../data/books.json";

function BookList() {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                gap: "20px",
                padding: "20px 40px 20px 40px",
                alignItems: "start",
                flexWrap: "wrap",
                justifyContent: "center",
                flex: "0 0 auto",
            }}
        >
            {/* New Book Button */}
            <div
                style={{
                    width: "170px",
                    height: "270px",
                    border: "5px solid #d3d3d3",
                    borderRadius: "8px",
                    backgroundColor: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                    e.target.style.borderColor = "#a0a0a0";
                    e.target.style.backgroundColor = "#f8f8f8";
                }}
                onMouseLeave={(e) => {
                    e.target.style.borderColor = "#d3d3d3";
                    e.target.style.backgroundColor = "white";
                }}
            >
                <span
                    style={{
                        color: "#a0a0a0",
                        fontSize: "24px",
                        fontWeight: "bold",
                        fontFamily: "serif",
                    }}
                >
                    New
                </span>
            </div>

            {books.map((book, index) => (
                <BookCard
                    key={index}
                    {...book}
                />
            ))}
        </div>
    );
}

export default BookList;
