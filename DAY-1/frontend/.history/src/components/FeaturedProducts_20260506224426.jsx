import { products } from '../data/products';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  return (
    <section className="py-5 ">
      <div className="container">
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-center mb-5">
          <h1 className="fw-bold">Featured Products</h1>

          <p className="m-0">View All Products →</p>
        </div>

        {/* PRODUCTS */}
        <div className="row">
          {products.map((product) => (
            <div className="col-md-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
