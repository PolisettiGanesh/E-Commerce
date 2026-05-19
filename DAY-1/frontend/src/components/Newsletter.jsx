import './newsletter.css';
const Newsletter = () => {
    return (
      <section className="newsletter-section py-5">

        <div className="container">

          <div className="newsletter-box text-center text-white">

            {/* Heading */}
            <p className="text-uppercase">
              Stay Updated
            </p>

            <h2 className="display-5 fw-bold">
              Subscribe To Our Newsletter
            </h2>

            <p className="mt-3 mb-5">
              Get updates about new collections,
              exclusive offers, and luxury fashion trends.
            </p>

            {/* Form */}
            <form className="newsletter-form">

              <input
                type="email"
                placeholder="Enter your email"
                className="form-control"
              />

              <button className="btn btn-light">
                Subscribe
              </button>

            </form>

          </div>
        </div>
      </section>
    );
  };

  export default Newsletter;
