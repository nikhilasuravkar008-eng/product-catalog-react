function ProductCard({
    name,
    price,
    category,
    image,
}) {
    return (
        <div className="card">
            <img
                src={image}
                alt={name}
                width="200"
            />

            <h2>{name}</h2>

            <p>{price}</p>

            <p>{category}</p>
        </div>
    );
}

export default ProductCard;