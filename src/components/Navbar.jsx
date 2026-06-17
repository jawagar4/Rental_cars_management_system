import React from "react";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar m-3 shadow border rounded-5 fixed-top">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          Vendhan
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list fs-1 text-white"></i>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/carslist">
                Explore Cars
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/service">
                Service
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

            {/* Booking Cart */}
            <li className="nav-item">
              <Link className="nav-link" to="/bookingcart">
                <i className="bi bi-box-fill fs-5"></i>
              </Link>
            </li>

            {/* Login Button */}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <div
                className="user-profile"
                role="button"
                aria-label="User Login Button"
              >
                <div className="user-profile-inner">
                  <i className="bi bi-person-fill"></i>
                  <Link to ={'/login'} className="login text-decoration-none nav-link">Log In</Link>
                </div>
              </div>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;