import logo from '../images/Red Black Online Shopping Logo (1).jpg'
import { FaCartShopping } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import './Navbar.css';
function Navbar() {
  return (
    <nav className="bg-white text-black d-flex justify-content-between align-items-center px-4 py-2 fixed-top border-bottom shadow-xl container-fluid mb-5">

      {/* Logo */}
      <div className="nav-logo ">
        <img
          src={logo}
          alt="Logo"
          style={{ height: "70px" ,width:"120px" ,}}
        />
      </div>

      {/* Menu */}
      <ul className=" nav-menu d-flex list-unstyled gap-4 text-white mt-3">
        <li className='me-4'><Link className='text-decoration-none'  to="/" >Shop</Link></li>
        <li className='me-4'><Link className='text-decoration-none' to="/men" >Men</Link></li>
        <li className='me-4'><Link className='text-decoration-none' to="/women" >Women</Link></li>
        <li className='me-4'><Link className='text-decoration-none ' to="/kids" >Kids</Link></li>
      </ul>

      {/* Login + Cart */}
      <div className=" nav-login-cart d-flex align-items-center gap-4 text-white me-4">
        <button className="btn btn-dark btn-md rounded-pill text-white">Login</button>
        <FaCartShopping size={30} />
      </div>

    </nav>
  )
}

export default Navbar


