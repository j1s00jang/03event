function BookCard({ image, price, url }) {
    return (
        <div className="book_card">
            {/* Book cover image */}
            <div className="book_card__image">
                <img
                    src={image}
                    alt={price}
                    className="book_card_cover"
                />
            </div>

            {/* price section */}
            <div className="book_card__price">
                <p className="book_card__price_text">{price}</p>
            </div>
            {/* Learn More button section */}
            <div className="book_card__cta">
                <a
                    href={url}
                    target="_blank"
                    className="book_card__link"
                >
                    Learn more
                </a>
            </div>
        </div>
    );
}

export default BookCard;
