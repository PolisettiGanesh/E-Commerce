import hero from "../images/banner-image4.jpg";

const Hero = () => {
  return (
    <section
      className="vh-100 d-flex align-items-center text-white"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${hero})`,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat:"no-repeat"
      }}
    >
      <div className="container text-center">

        <h1
          className="fw-bold display-1"
          style={{ letterSpacing: "2px" }}
        >
          THE NEW ERA OF <br /> LUXURY.
        </h1>

        <p className="lead mt-4">
          Curated essentials for the modern lifestyle.
          Quality that speaks for itself.
        </p>

        <div className="mt-5 d-flex justify-content-center gap-3">

          <button className="btn btn-light btn-lg rounded-pill px-5">
            Shop Now →
          </button>

          <button className="btn btn-outline-light btn-lg rounded-pill px-5">
            Our Vision
          </button>

        </div>
      </div>
    </section>
  );
};

export default Hero;
