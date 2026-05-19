import cat1 from "../images/selling-products11.jpg";
import cat2 from "../images/selling-products14.jpg";
import cat3 from "../images/selling-products19.jpg";
import './categories.css'
const Categories = () => {
  return (
    <section className="py-5">

      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">

          <p className="text-uppercase text-muted">
            Shop By Category
          </p>

          <h2 className="fw-bold display-5">
            Explore Collections
          </h2>

        </div>

        {/* Grid */}
        <div className="row g-4">

          {/* Category 1 */}
          <div className="col-lg-4">

            <div className="category-card">

              <img src={cat1} alt="" />

              <div className="category-overlay">

                <h3>Men Fashion</h3>

                <button className="btn btn-light rounded-pill px-4">
                  Explore
                </button>

              </div>
            </div>
          </div>

          {/* Category 2 */}
          <div className="col-lg-4">

            <div className="category-card">

              <img src={cat2} alt="" />

              <div className="category-overlay">

                <h3>Luxury Shoes</h3>

                <button className="btn btn-light rounded-pill px-4">
                  Explore
                </button>

              </div>
            </div>
          </div>

          {/* Category 3 */}
          <div className="col-lg-4">

            <div className="category-card">

              <img src={cat3} alt="" />

              <div className="category-overlay">

                <h3>Accessories</h3>

                <button className="btn btn-light rounded-pill px-4">
                  Explore
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Categories;
