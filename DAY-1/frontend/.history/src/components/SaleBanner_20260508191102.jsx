import sale from "../images/banner-image5.jpg";
import './salebanner.css';
const SaleBanner = () => {
  return (
    <section className="py-5">

      <div className="container">

        <div className="sale-banner">

          <div className="row align-items-center">

            {/* Left Content */}
            <div className="col-lg-6">

              <div className="p-5 text-white">

                <p className="text-uppercase fw-semibold">
                  Limited Time Offer
                </p>

                <h2 className="display-3 fw-bold">
                  Summer Sale
                  <br />
                  Up To 50% Off
                </h2>

                <p className="lead mt-4">
                  Discover premium collections crafted
                  for modern lifestyles and timeless fashion.
                </p>

                <button
                  className="
                    btn
                    btn-light
                    btn-lg
                    rounded-pill
                    px-5
                    mt-4
                  "
                >
                  Shop Collection
                </button>

              </div>
            </div>

            {/* Right Image */}
            <div className="col-lg-6">

              <img
                src={sale}
                alt=""
                className="img-fluid sale-image"
              />

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SaleBanner;
