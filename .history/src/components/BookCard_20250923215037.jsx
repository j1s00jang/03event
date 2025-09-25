function BookCard({ image, price, url, index = 0 }) {
    // Simple grid position calculation
    const gridStyle = {
        gridColumn: `${(index % 5) + 2}`,
        gridRow: `${Math.floor(index / 5) + 1}`,
    };

    return (
        <div
            className="book_item"
            style={gridStyle}
        >
            <div className="book_card_container">
                {/* Book cover container starts here */}
                <div className="book_cover_container">
                    <img
                        src={image}
                        alt={price}
                        className="book_cover"
                    />
                </div>

                {/* price section */}
                <div className="book_price">
                    <p className="book_price_text">{price}</p>
                </div>
                {/* Learn More button section */}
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
