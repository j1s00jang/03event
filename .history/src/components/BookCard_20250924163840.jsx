function BookCard({ image, price, url, index = 0 }) {
    // Book Covers arrange in grid position, nothing under the new btn
    const gridStyle = {
        gridColumn: `${(index % 5) + 2}`,
        gridRow: `${Math.floor(index / 5) + 1}`,
    };

    // const handleRemove = (e) => {
    //     if (e.target.closest('.book_card_container')) {
    // }

    return (
        <div
            className="book_item"
            style={gridStyle}
        >
            <div
                className="book_card_container"
                id="book_card_container_primary"
            >
                <button
                    className="remove_btn"
                    id="remove_btn_primary"
                >
                    Remove
                </button>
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
