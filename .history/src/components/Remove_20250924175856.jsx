function RemoveBtn({ index, removeBook }) {
    function remove(e) {
        e.preventDefault();
        e.stopPropagation();
        removeBook(index);
    }

    return (
        <div
            className="remove_btn"
            onClick={remove}
        >
            <span>remove</span>
        </div>
    );
}

export default RemoveBtn;
