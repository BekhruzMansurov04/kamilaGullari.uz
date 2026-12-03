import React from 'react';
import './Haqida.css';

function Haqida() {
  return (
    <div className="haqida-page">


      <section className="about-section-uz">

        <div className="about-container-uz">

          <div className="about-image-side">


            <div className="flower-collage-placeholder">
              <img
                src="https://kamilas.uz/about/kamilas-team-flowers.jpg"
                alt="Kamila's Flowers"
                className="about-flower-image"
              />
            </div>

          </div>

          <div className="about-text-side">

            <span className="section-subtitle-uz">
              BIZ HAQIMIZDA
            </span>

            <h1 className="section-title-uz">
              Har bir gul ortida haqiqiy insonlar bor
            </h1>

            <p className="about-paragraph">
              Kamila's Flowers - buket oddiy xarid emas, balki muhim
              voqeaning bir qismiga aylanadigan gul do'koni.
            </p>

            <p className="about-paragraph">
              Menejerlar kayfiyat, sabab va istaklaringizga mos gullarni
              tanlashga yordam beradi, floristlar esa shakl, rang va
              detallarni e'tibor bilan uyg'unlashtiradi.
            </p>

            <p className="about-paragraph">
              Kamila's ortida haqiqiy insonlar bor: ular buket qanday
              chiqishi, siz nima deyishingiz va u qanday his olib
              kelishiga befarq emas.
            </p>

            <p className="about-paragraph highlight-text">
              Do'konga keling yoki onlayn buyurtma bering. Buketingizni
              gullarni chin dildan sevadigan insonlar yig'ib bersin.
            </p>

          </div>

        </div>

      </section>


      <footer className="footer-uz">

        <div className="footer-content-uz">

          <div className="footer-brand-uz">

            <h2 className="footer-logo-uz">
              🌸 KAMILA'S
            </h2>

            <p className="footer-desc-uz">
              Toshkentdagi gul do'koni, 2022 yildan beri.
            </p>

            <div className="footer-socials-uz">

              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="social-link-uz"
              >
                ✈️ Telegram-kanal
                <span>@kamilas_flowers</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-link-uz"
              >
                📸 Instagram
                <span>@kamilas_flowers</span>
              </a>

            </div>

          </div>

          <div className="footer-links-grid-uz">

            <div className="footer-links-col">
              <a href="/tayyor-buketlar">Tayyor buketlar</a>
              <a href="/katalog">Buketlar katalogi</a>
              <a href="/vazalar">Vazalar</a>
              <a href="/parvarish">Parvarish</a>
              <a href="/kontaktlar">Kontaktlar</a>
            </div>

            <div className="footer-links-col">
              <a href="/ulgurji-gullar">Ulgurji gullar</a>
              <a href="/otkritkalar">Otkritkalar</a>
              <a href="/chegirmalar">Chegirmalar</a>
              <a href="/haqimizda" className="active-link">
                Biz haqimizda
              </a>
            </div>

          </div>

          <div className="footer-contacts-uz">

            <p>
              Toshkent, Shota Rustaveli, 55
            </p>

            <p className="footer-phone-uz">
              +998 94 998 45 20
            </p>

            <p className="footer-hours-uz">
              Dushanba-shanba: 9:00 - 00:00;
              yakshanba: 11:00 - 20:00.
              Dam olish kunisiz.
            </p>

          </div>

        </div>

        <div className="footer-bottom-uz">

          <span>
            Kamila's 2022-2026
          </span>

          <a
            href="https://t.me"
            className="telegram-contact-uz"
          >
            Telegram orqali bog'lanish
          </a>

        </div>

      </footer>

    </div>
  );
}

export default Haqida;