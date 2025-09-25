import Modal from "./Modal";
import ProductForm from "./ProductForm";

function NewBookButton() {
    return (
        <div className="new_book_button_container">
            <div
                className="new_book_button"
                onClick={() => document.querySelector(".add_book_btn").click()}
            >
                <Modal
                    btnLabel="New"
                    btnClassName="add_book_btn"
                >
                    <ProductForm />
                </Modal>
            </div>
        </div>
    );
}

export default NewBookButton;
