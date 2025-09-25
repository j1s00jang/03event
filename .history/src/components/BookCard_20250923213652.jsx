function BookCard({ image, price, url, index = 0 }) {
    // Calculate grid position
    const getGridPosition = (index) => {
        if (index < 5) {
            // First row: columns 2-6
            return {
                gridColumn: `${index + 2}`,
                gridRow: "1",
            };
        } else {
            // Second row and beyond: columns 2-6 only
            const adjustedIndex = index - 5;
            return {
                gridColumn: `${(adjustedIndex % 5) + 2}`,
                gridRow: `${Math.floor(adjustedIndex / 5) + 2}`,
            };
        }
    };

    const gridStyle = getGridPosition(index);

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
