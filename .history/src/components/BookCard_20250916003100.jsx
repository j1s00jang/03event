function BookCard({ image, price, website }) {
    return (
        <div
            style={{
                border: "1px solid #000000",
                width: "170px",
                height: "250px",
                display: "grid",
                alignItems: "center",
                gridTemplateColumn:
                    "150px repeat(auto-fill, minmax(200px, 1fr))",
            }}
        >
            {/* Image section */}
            <div
                style={{
                    height: "200px",
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                }}
            >
                <img
                    src={image}
                    alt={price}
                    style={{
                        width: "100%",
                        height: "90%",
                        objectFit: "cover",
                    }}
                />
            </div>
            {/* price section */}
            <div
                style={{
                    flex: 1,
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "10px",
                    textAlign: "center",
                }}
            >
                <p
                    style={{
                        color: "black",
                        fontSize: "16px",
                        margin: "0",
                        fontWeight: "normal",
                        lineHeight: "1.0",
                    }}
                >
                    {price}
                </p>
            </div>
            {/* Learn More button section */}
            <div
                style={{
                    backgroundColor: "#3a4660",
                    width: "100%",
                    height: "28px",
                    display: "center",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <a
                    href={website}
                    target="_blank"
                    style={{
                        width: "100%",
                        height: "100%",
                        lineHeight: "28px",
                        textDecoration: "none",
                        backgroundColor: "#3a4660",
                        color: "white",
                        fontSize: "18px",
                        fontWeight: "normal",
                        textAlign: "center",
                        display: "block",
                    }}
                >
                    Learn more
                </a>
            </div>
        </div>
    );
}

export default BookCard;
