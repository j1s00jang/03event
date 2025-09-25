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
                    width: "100%",
                }}
            >
                <a
                    href={website}
                    target="_blank"
                    style={{
                        lineHeight: "28px",
                        fontWeight: "normal",
                        display: "block",
                        height: "2rem",
                        width: "100%",
                        backgroundColor: "#3a4660",
                        position: "absolute",
                        bottom: "0",
                        left: "0",
                        textDecoration: "none",
                        textAlign: "center",
                        color: "white",
                        fontSize: "1.2rem",
                        paddingTop: "0.2rem",
                    }}
                >
                    Learn more
                </a>
            </div>
        </div>
    );
}

export default BookCard;
