import products from "../data/products";
import ProductCard from "./ProductCard";

const Products = () => {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">

          <p className="text-uppercase text-muted">
            Featured Collection
          </p>

          <h2 className="fw-bold display-5">
            Trending Products
          </h2>

        </div>

        {/* Products Grid */}
        <div className="row g-4">

          {products.map((product) => (

            <div
              className="col-md-6 col-lg-3"
              key={product.id}
            >

              <ProductCard
                image={product.image}
                title={product.title}
                price={product.price}
                category={product.category}
              />

            </div>

          ))}

        </div>
      </div>
    </section>
  );
};

export default Products;
