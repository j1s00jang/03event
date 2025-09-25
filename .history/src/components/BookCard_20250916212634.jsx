function BookCard({ image, price, website }) {
    return (
        <div
            style={{
                border: "1px solid #000000",
                width: "170px",
                height: "270px",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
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
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingBottom: "45px",
                    textAlign: "center",
                }}
            >
                <p
                    style={{
                        color: "black",
                        fontSize: "0.9rem",
                        margin: "0",
                        fontWeight: "bold",
                        lineHeight: "1.6",
                    }}
                >
                    {price}
                </p>
            </div>
            {/* Learn More button section */}
            <div
                style={{
                    height: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <a
                    href={website}
                    target="_blank"
                    style={{
                        display: "block",
                        height: "30px",
                        width: "100%",
                        backgroundColor: "#3a4660",
                        textDecoration: "none",
                        textAlign: "center",
                        color: "white",
                        fontSize: "1.2rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    Learn more
                </a>
            </div>
        </div>
    );
}

export default BookCard;
