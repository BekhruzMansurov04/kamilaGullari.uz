import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-icon">✿</span>
              KAMILA'S
            </Link>

            <p className="footer-description">
              A flower shop in Tashkent since 2022.
              We create beautiful bouquets for every special moment.
            </p>

            <div className="social-buttons">
              <a
                href="https://t.me/kamilas_flowers"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <span>✈️</span>
                Telegram
              </a>

              <a
                href="https://instagram.com/kamilas_flowers"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
              >
                <span>📸</span>
                Instagram
              </a>
            </div>
          </div>

          <div className="footer-menu">
            <div className="footer-menu-column">
              <Link to="/tayyor-guldastalar">
                Ready Bouquets
              </Link>

              <Link to="/katalog">
                Bouquet Catalog
              </Link>

              <Link to="/vazalar">
                Vases
              </Link>

              <Link to="/gamxorlik">
                Flower Care
              </Link>

              <Link to="/haqida">
                Contacts
              </Link>
            </div>

            <div className="footer-menu-column">
              <Link to="/ulgurji-gullar">
                Wholesale Flowers
              </Link>

              <Link to="/pochta-kartalari">
                Postcards
              </Link>

              <Link to="/chegirma">
                Discounts
              </Link>

              <Link to="/haqida">
                About Us
              </Link>
            </div>
          </div>

          <div className="footer-contacts">
            <h4>Contact Us</h4>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Tashkent%2C%20Shota%20Rustaveli%2055"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              Tashkent, Shota Rustaveli 55
            </a>

            <a
              href="tel:+998949984520"
              className="phone"
            >
              +998 94 998 45 20
            </a>

            <div className="working-hours">
              <p>
                <strong>Mon–Sat:</strong> 9:00 AM – 12:00 AM
              </p>

              <p>
                <strong>Sun:</strong> 11:00 AM – 8:00 PM
              </p>

              <p>
                Open every day.
              </p>
            </div>
          </div>
        </div>


        <div className="footer-bottom">
          <span>
            © 2022–2026 Kamila's Flowers. All rights reserved.
          </span>

          <a
            href="https://t.me/kamilas_flowers"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact us on Telegram →
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
