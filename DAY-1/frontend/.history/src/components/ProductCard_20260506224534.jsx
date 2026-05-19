const ProductCard = ({ product }) => {
  return (
    <div className="card border-0">
      <img src={product.image} alt={product.name} className="card-img-top" />

      <div className="card-body px-0">
        <h4 className="fw-semibold">{product.name}</h4>

        <h3 className="text-secondary">${product.price}.00</h3>
      </div>
    </div>
  );
};

export default ProductCard;
