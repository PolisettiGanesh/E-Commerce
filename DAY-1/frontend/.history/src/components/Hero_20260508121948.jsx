import bannerImage from '../images/banner1.jpg';

const Hero = () => {
  return (
    <section
      className="d-flex align-items-center my-5 "
      style={{
        backgroundImage: `url(${bannerImage})`,
        height: '90vh',
        backgroundSize: 'cover',
        backgroundPosition: 'top right',
      }}
    >

      <div className="container w-100 " >
        <div className="col-md-5">
          <h1 className="display-2 fw-bold text-dark">New Collections</h1>

          <p className="fs-5 mt-3 text-dark">
            Discover premium fashion collections for modern lifestyle.
          </p>

          <button className="btn btn-info btn-lg mt-4 px-4">Shop Now</button>
        </div>
      </div>

      {/* </div> */}
    </section>
  );
};

export default Hero;
