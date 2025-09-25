function ProductForm() {
    return (
        <div className="form_container">
            <h2 className="form_title">Add Book</h2>
            <form>
                <div
                    className="form_control"
                    id="form_control_primary"
                >
                    <label>Title</label>
                    <input
                        name="book_title"
                        type="text"
                        placeholder="book title..."
                    />
                </div>
                <div
                    className="form_control"
                    id="form_control_primary"
                >
                    <label>Author</label>
                    <input
                        name="book_author"
                        type="text"
                        placeholder="Author"
                    />
                </div>
                <div
                    className="form_control"
                    id="form_control_primary"
                >
                    <label>Publisher</label>
                    <input
                        name="book_publisher"
                        type="text"
                        placeholder="Publisher"
                    />
                </div>
                <div
                    className="form_control"
                    id="form_control_primary"
                >
                    <label>Publication Year</label>
                    <input
                        name="book_publication_year"
                        type="number"
                    />
                </div>
                <div
                    className="form_control"
                    id="form_control_primary"
                >
                    <label>Language</label>
                    <input
                        name="book_language"
                        type="text"
                        placeholder="Language"
                    />
                </div>
                <div
                    className="form_control"
                    id="form_control_primary"
                >
                    <label>Page</label>
                    <input
                        name="book_page"
                        type="number"
                    />
                </div>
                <button
                    className="save_btn_primary"
                    id="save_btn"
                >
                    Save
                </button>
            </form>
        </div>
    );
}

export default ProductForm;
