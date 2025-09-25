import RemoveBtn from "./Remove";

function BookCard({ image, price, url, index, removeBook }) {
    return (
        <div className="book_item">
            <div
                className="book_card_container"
                id="book_card_container_primary"
            >
                <RemoveBtn
                    index={index}
                    removeBook={removeBook}
                />
                <div className="book_cover_container">
                    <img
                        src={image}
                        alt={price}
                        className="book_cover"
                    />
                </div>
                <div className="book_price">
                    <p className="book_price_text">{price}</p>
                </div>
                <div className="learnMore_btn">
                    <a
                        href={url}
                        target="_blank"
                        className="learnMore_link"
                    >
                        Learn more
                    </a>
                </div>
            </div>
        </div>
    );
}

export default BookCard;
