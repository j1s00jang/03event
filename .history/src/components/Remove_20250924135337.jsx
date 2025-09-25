function RemoveBtn() {
    function remove(e) {
        if (e.target.tagName !== "span") {
            return;
        }
        e.currentTarget.remove();

        return (
            <div
                className="remove_btn"
                onClick={remove}
            >
                <span>remove</span>
            </div>
        );
    }
}

export default RemoveBtn;
