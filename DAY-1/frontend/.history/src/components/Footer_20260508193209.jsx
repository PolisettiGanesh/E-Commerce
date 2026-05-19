import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
  } from "react-icons/fa";
import './footer.css';
  const Footer = () => {
    return (
      <footer className="footer-section text-white pt-5 pb-4">

        <div className="container">

          <div className="row g-5">

            {/* Brand */}
            <div className="col-lg-4">

              <h2 className="fw-bold mb-4">
                LUXEMARKET
              </h2>

              <p className="text-light">
                Premium fashion and luxury collections
                crafted for modern lifestyles and timeless elegance.
              </p>

              {/* Social Icons */}
              <div className="d-flex gap-3 mt-4">

                <div className="social-icon">
                  <FaFacebookF />
                </div>

                <div className="social-icon">
                  <FaInstagram />
                </div>

                <div className="social-icon">
                  <FaTwitter />
                </div>

                <div className="social-icon">
                  <FaYoutube />
                </div>

              </div>

            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">

              <h5 className="fw-bold mb-4">
                Quick Links
              </h5>

              <ul className="list-unstyled footer-links">

                <li>Home</li>
                <li>Shop</li>
                <li>About</li>
                <li>Contact</li>

              </ul>

            </div>

            {/* Categories */}
            <div className="col-lg-3 col-md-6">

              <h5 className="fw-bold mb-4">
                Categories
              </h5>

              <ul className="list-unstyled footer-links">

                <li>Men Fashion</li>
                <li>Shoes</li>
                <li>Accessories</li>
                <li>Luxury Collection</li>

              </ul>

            </div>

            {/* Contact */}
            <div className="col-lg-3">

              <h5 className="fw-bold mb-4">
                Contact
              </h5>

              <ul className="list-unstyled footer-links">

                <li>Email: support@luxemarket.com</li>
                <li>Phone: +1 234 567 890</li>
                <li>New York, USA</li>

              </ul>

            </div>

          </div>

          {/* Bottom */}
          <hr className="border-secondary my-5" />

          <div className="text-center text-light">

            <p className="mb-0">
              © 2025 LuxeMarket. All Rights Reserved.
            </p>

          </div>

        </div>
      </footer>
    );
  };

  export default Footer;
