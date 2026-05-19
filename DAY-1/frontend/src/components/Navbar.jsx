import { Link } from 'react-router-dom';
import { FaCartShopping } from 'react-icons/fa6';
import Logo from '../images/ChatGPT Image May 8, 2026, 03_42_58 PM.jpg';
import { useAuth } from '../context/AuthContext';
const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-0 fixed-top">
      <div className="container">
        {/* Logo */}
        <a className="navbar-brand fw-bold fs-2" href="#">
          <img
            src={Logo}
            alt="nav-logo"
            style={{ width: '120px', height: '70px' }}
          />
        </a>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navmenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav mx-auto gap-4">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Store
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Contact
              </Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to="/profile">
                  Profile
                </Link>
              </li>
            )}
          </ul>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-4">
            <div className="position-relative">
              <FaCartShopping size={22} />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
                1
              </span>
            </div>

            {user ? (
              <button
                onClick={logout}
                className="
        btn
        btn-dark
        rounded-pill
        px-4
      "
              >
                Logout
              </button>
            ) : (
              <Link
                to="/signin"
                className="
        btn
        btn-dark
        rounded-pill
        px-4
      "
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
