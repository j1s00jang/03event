import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BookGrid from "./components/BookGrid.jsx";
import NewBookButton from "./components/NewBookButton.jsx";
import "./index.css";

function App() {
    return (
        <div>
            <Header />
            <main>
                <NewBookButton />
                <BookGrid />
            </main>
            <Footer />
        </div>
    );
}

export default App;
