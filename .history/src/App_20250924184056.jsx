import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BookGrid from "./components/BookGrid.jsx";
import "./index.css";

function App() {
    return (
        <div>
            <Header />
            <main>
                <BookGrid />
            </main>
            <Footer />
        </div>
    );
}

export default App;
