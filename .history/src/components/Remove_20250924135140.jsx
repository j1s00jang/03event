function remove(e) {
    if (e.target.tagName !== "span") {
        return;
    }
    e.currentTarget.remove();
}
