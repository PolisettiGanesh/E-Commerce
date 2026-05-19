const ProductCard = ({ image, title, price, category }) => {
  return (
    <div className="card border-0 shadow-sm h-100 product-card">

      {/* Product Image */}
      <img
        src={image}
        alt={title}
        className="card-img-top"
        style={{
          height: "320px",
          objectFit: "cover",
        }}
      />

      {/* Card Body */}
      <div className="card-body">

        {/* Category */}
        <span className="badge bg-dark mb-3">
          {category}
        </span>

        {/* Title */}
        <h5 className="fw-bold">
          {title}
        </h5>

        {/* Price */}
        <p className="text-muted">
          {price}
        </p>

        {/* Button */}
        <button className="btn btn-dark w-100 rounded-pill">
          Add To Cart
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
