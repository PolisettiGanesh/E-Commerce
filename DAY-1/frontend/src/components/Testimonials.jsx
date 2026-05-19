import { FaStar } from "react-icons/fa";
import './testimonials.css';
const Testimonials = () => {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">

          <p className="text-uppercase text-muted">
            Testimonials
          </p>

          <h2 className="fw-bold display-5">
            What Our Customers Say
          </h2>

        </div>

        {/* Cards */}
        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-lg-4">

            <div className="card border-0 shadow-sm h-100 p-4 testimonial-card">

              {/* Stars */}
              <div className="mb-3 text-warning">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              {/* Review */}
              <p className="text-muted">
                Amazing quality and premium feel.
                The delivery was fast and the
                customer service was excellent.
              </p>

              {/* User */}
              <div className="d-flex align-items-center mt-4">

                <img
                  src="https://i.pravatar.cc/60?img=1"
                  alt=""
                  className="rounded-circle"
                />

                <div className="ms-3">

                  <h6 className="mb-0 fw-bold">
                    Daniel Carter
                  </h6>

                  <small className="text-muted">
                    Fashion Designer
                  </small>

                </div>

              </div>

            </div>
          </div>

          {/* Card 2 */}
          <div className="col-lg-4">

            <div className="card border-0 shadow-sm h-100 p-4 testimonial-card">

              <div className="mb-3 text-warning">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-muted">
                LuxeMarket completely changed my
                shopping experience. Everything
                feels elegant and premium.
              </p>

              <div className="d-flex align-items-center mt-4">

                <img
                  src="https://i.pravatar.cc/60?img=5"
                  alt=""
                  className="rounded-circle"
                />

                <div className="ms-3">

                  <h6 className="mb-0 fw-bold">
                    Sophia Williams
                  </h6>

                  <small className="text-muted">
                    Entrepreneur
                  </small>

                </div>

              </div>

            </div>
          </div>

          {/* Card 3 */}
          <div className="col-lg-4">

            <div className="card border-0 shadow-sm h-100 p-4 testimonial-card">

              <div className="mb-3 text-warning">

                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />

              </div>

              <p className="text-muted">
                Beautiful collections and amazing
                quality products. Highly recommend
                this store for luxury fashion lovers.
              </p>

              <div className="d-flex align-items-center mt-4">

                <img
                  src="https://i.pravatar.cc/60?img=8"
                  alt=""
                  className="rounded-circle"
                />

                <div className="ms-3">

                  <h6 className="mb-0 fw-bold">
                    Michael Brown
                  </h6>

                  <small className="text-muted">
                    Creative Director
                  </small>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
