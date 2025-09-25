function RemoveBtn() {
    function remove(e) {
        if (e.target.tagName !== "span") {
            return;
        }
        // Find the book_item (parent of book_card_container) and remove it
        const bookCard = e.currentTarget.closest(".book_item");
        if (bookCard) {
            bookCard.remove();
        }
    }

    return (
        <div
            className="remove_btn"
            onClick={remove}
        >
            <span>remove!</span>
        </div>
    );
}

export default RemoveBtn;
