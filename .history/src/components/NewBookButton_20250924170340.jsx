import Modal from "./Modal";
import ProductForm from "./ProductForm";

function NewBookButton() {
    return (
        <div className="new_book_button">
            <h3 className="new_text">New!</h3>
            <Modal
                btnLabel="New"
                btnClassName="add_book_btn"
            >
                <ProductForm />
            </Modal>
        </div>
    );
}

export default NewBookButton;
