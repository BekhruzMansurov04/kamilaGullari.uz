import React from "react";
import { NavLink } from "react-router-dom";

import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <NavLink to="/katalog" className="logo">
          <img
            src="https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSXFFtY9oTqAdZ7DjM-_GWp97iouNfJARJKMTM9ZVcFnGk5-EqK"
            alt="KAMILA'S"
            className="logo-image"
          />
        </NavLink>

        <ul className="nav-menu">

          <li>
            <NavLink to="/tayyor-guldastalar">
              Ready Bouquets
            </NavLink>
          </li>

          <li>
            <NavLink to="/ulgurji-gullar">
              Wholesale Flowers
            </NavLink>
          </li>

          <li>
            <NavLink to="/pochta-kartalari">
              Postcards
            </NavLink>
          </li>

          <li>
            <NavLink to="/vazalar">
              Vases
            </NavLink>
          </li>

          <li>
            <NavLink to="/chegirma">
              Discounts
            </NavLink>
          </li>

          <li>
            <NavLink to="/gamxorlik">
              Care
            </NavLink>
          </li>

          <li>
            <NavLink to="/haqida">
              About
            </NavLink>
          </li>

        </ul>

        <div className="lang-switch">
          <span>RU</span>
          <span>|</span>
          <span>UZ</span>
          <span>|</span>
          <span>EN</span>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;