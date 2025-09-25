import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BookGrid from "./components/BookGrid.jsx";
import booksData from "./data/books.json";
import "./index.css";

function App() {
    const [books, setBooks] = useState(booksData);

    const removeBook = (index) => {
        setBooks((prevBooks) => prevBooks.filter((_, i) => i !== index));
    };

    return (
        <div>
            <Header />
            <main>
                <BookGrid
                    books={books}
                    removeBook={removeBook}
                />
            </main>
            <Footer />
        </div>
    );
}

export default App;
