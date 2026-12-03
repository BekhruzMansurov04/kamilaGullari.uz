import React from "react";
import { Link } from "react-router-dom";
import "./Katalog.css";

const TELEGRAM_URL = "https://t.me/kamilas_flowers";

const guldastalar = [
  {
    id: 1,
    name: "Микс гладиолусы 2.0",
    tag: "Букеты",
    price: "226 500 сум",
    oldPrice: "302 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/10/9/mtvm1cds3S0T.webp",
  },
  {
    id: 2,
    name: "Лучик",
    tag: "Букеты",
    price: "245 000 сум",
    oldPrice: "",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtycca1sx1Uh.webp",
  },
  {
    id: 3,
    name: "Улыбка",
    tag: "Букеты",
    price: "251 000 сум",
    oldPrice: "",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/02/73/mtjpt8c1vJDf.webp",
  },
  {
    id: 4,
    name: "Спрей",
    tag: "Букеты",
    price: "258 000 сум",
    oldPrice: "344 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4gyb1rkrl6.webp",
  },
];

const ulgurji = [
  {
    id: 1,
    name: "Хризантема кустовая",
    tag: "Оптовые цветы",
    count: "27 dona",
    price: "27 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/07/08/73/mrbry4s2osdR.webp",
  },
  {
    id: 2,
    name: "Диантус",
    tag: "Оптовые цветы",
    count: "20 dona",
    price: "10 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/07/08/73/mrc7roe3lCO2.webp",
  },
  {
    id: 3,
    name: "Эвкалипт",
    tag: "Оптовые цветы",
    count: "100 dona",
    price: "12 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/07/08/73/mrc7qtw8JuPr.webp",
  },
  {
    id: 4,
    name: "Роза пионовидная",
    tag: "Оптовые цветы",
    count: "274 dona",
    price: "27 200 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4gyb1rkrl6.webp",
  },
];

const referens = [
  {
    id: 1,
    name: "Нежный букет",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/05/73/mtoekf4f2eEI.webp",
  },
  {
    id: 2,
    name: "Розовый букет",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4gxns1ZKTU.webp",
  },
  {
    id: 3,
    name: "Весенний букет",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/10/9/mtvm3wayPHGP.webp",
  },
];

const otkritkalarVaVazalar = [
  {
    id: 1,
    type: "Открытка",
    name: "Для любимой мамы",
    desc: "Спасибо, что ты моя мама.",
    price: "10 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25rtglkRUj.webp",
  },
  {
    id: 2,
    type: "Открытка",
    name: "Любимой семье",
    desc: "Спасибо, что ты моя семья.",
    price: "10 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25r69qDgvF.webp",
  },
  {
    id: 3,
    type: "Vaza",
    name: "Изящная ваза",
    desc: "",
    price: "110 000 сум",
    image:
      "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24wl6puUf5.webp",
  },
];

function Katalog() {
  const telegramBuy = () => {
    window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="home-page">

    
      <section className="hero-section">
        <div className="hero-overlay">

          <span className="hero-sub">
            Flower shop in Tashkent
          </span>

          <h1>Kamila's</h1>

          <div className="hero-actions">

            <Link
              to="/tayyor-guldastalar"
              className="btn-primary"
            >
              Bouquets for Sale
            </Link>

            <Link
              to="/katalog"
              className="btn-secondary"
            >
              Bouquet Catalog
            </Link>

          </div>

        </div>
      </section>




      <section className="section-container">

        <div className="section-heading">

          <div>
            <span className="section-tag">
              BOUQUETS
            </span>

            <h2 className="section-title">
              Bouquets for Sale
            </h2>
          </div>

          <Link
            to="/tayyor-guldastalar"
            className="btn-more"
          >
            View all bouquets
          </Link>

        </div>


        <div className="grid-4x">

          {guldastalar.map((item) => (

            <article
              key={item.id}
              className="product-card"
            >

              <div className="img-holder">

                <img
                  src={item.image}
                  alt={item.name}
                />

              </div>


              <div className="product-info">

                <span className="card-tag">
                  {item.tag}
                </span>

                <h3>
                  {item.name}
                </h3>


                <div className="price-wrapper">

                  {item.oldPrice && (
                    <span className="old-price">
                      {item.oldPrice}
                    </span>
                  )}

                  <span className="current-price">
                    {item.price}
                  </span>

                </div>


                <button
                  className="btn-order"
                  onClick={telegramBuy}
                >
                  Заказать
                </button>

              </div>

            </article>

          ))}

        </div>

      </section>



      <section className="section-container gray-bg">

        <div className="section-heading">

          <div>

            <span className="section-tag">
              WHOLESALE
            </span>

            <h2 className="section-title">
              Wholesale Flowers
            </h2>

            <p className="section-subtitle">
              Fresh flowers at wholesale prices.
            </p>

          </div>

        </div>


        <div className="grid-4x">

          {ulgurji.map((item) => (

            <article
              key={item.id}
              className="product-card"
            >

              <div className="img-holder">

                <img
                  src={item.image}
                  alt={item.name}
                />

              </div>


              <div className="product-info">

                <span className="card-tag">
                  {item.tag}
                </span>

                <h3>
                  {item.name}
                </h3>

                <span className="count-info">
                  доступно {item.count}
                </span>

                <span className="current-price">
                  {item.price}
                </span>


                <button
                  className="btn-order"
                  onClick={telegramBuy}
                >
                  Заказать
                </button>

              </div>

            </article>

          ))}

        </div>


        <div className="center-btn">

          <Link
            to="/ulgurji-gullar"
            className="btn-more"
          >
            View all flowers
          </Link>

        </div>

      </section>


    
      <section className="section-container">

        <div className="referens-layout">

          <div className="referens-text">

            <span>
              BOUQUET CATALOG
            </span>

            <h2>
              Past work can be saved as a reference
            </h2>

            <p>
              The catalog helps choose the mood,
              shape and palette of a future order.
            </p>

            <Link
              to="/katalog"
              className="btn-more-dark"
            >
              View catalog
            </Link>

          </div>


          <div className="grid-3x">

            {referens.map((item) => (

              <article
                key={item.id}
                className="ref-card"
              >

                <div className="img-holder">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                </div>


                <div className="ref-footer">

                  <div>

                    <span>
                      Bouquet Catalog
                    </span>

                    <h3>
                      {item.name}
                    </h3>

                  </div>


                  <Link
                    to="/katalog"
                    className="btn-view"
                  >
                    View
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


    

      <section className="section-container">

        <div className="section-header-flex">

          <div>

            <span className="section-tag">
              ADD-ONS
            </span>

            <h2 className="section-title">
              Postcards and vases
            </h2>

          </div>


          <div className="tab-buttons">

            <Link
              to="/pochta-kartalari"
              className="tab-btn active"
            >
              Postcards
            </Link>

            <Link
              to="/vazalar"
              className="tab-btn"
            >
              Vases
            </Link>

          </div>

        </div>


        <div className="grid-3x">

          {otkritkalarVaVazalar.map((item) => (

            <article
              key={item.id}
              className="product-card row-card"
            >

              <div className="img-holder">

                <img
                  src={item.image}
                  alt={item.name}
                />

              </div>


              {item.desc && (
                <p className="decor-quote">
                  “{item.desc}”
                </p>
              )}


              <div className="product-info">

                <span className="card-tag text-pink">
                  {item.type}
                </span>

                <h3>
                  {item.name}
                </h3>

                <span className="current-price">
                  {item.price}
                </span>


                <button
                  className="btn-order"
                  onClick={telegramBuy}
                >
                  Заказать
                </button>

              </div>

            </article>

          ))}

        </div>

      </section>


    
      <section className="section-container about-section">

        <div className="about-grid">

          <div className="about-img">

            <img
              src="https://kamilas.uz/about/kamilas-team-flowers.jpg"
              alt="Kamila's florist with flowers"
            />

          </div>


          <div className="about-content">

            <span>
              ABOUT
            </span>

            <h2>
              Kamila's is people who truly love flowers
            </h2>

            <p>
              Kamila's Flowers is a flower shop where
              a bouquet becomes part of a special moment,
              not just a purchase.
            </p>

            <p>
              Managers help choose flowers for the mood,
              occasion and your wishes, while florists
              arrange every composition with care for
              shape, color and detail.
            </p>

            <p>
              Behind Kamila's are real people who care
              how the bouquet turns out.
            </p>

            <Link
              to="/haqida"
              className="btn-link"
            >
              More
            </Link>

          </div>

        </div>

      </section>



      <section className="section-container contacts-section">

        <span className="section-tag">
          CONTACTS
        </span>

        <h2>
          Shota Rustaveli, 55
        </h2>

        <p>
          Mon-Sat: 9:00 - 00:00;
          Sunday: 11:00 - 20:00.
          Open daily.
        </p>


        <div className="contacts-actions">

          <button
            className="btn-primary-pink"
            onClick={telegramBuy}
          >
            Message
          </button>

          <a
            href="https://maps.google.com/?q=Shota+Rustaveli+55+Tashkent"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary-outline"
          >
            Address and location
          </a>

        </div>

      </section>

    </main>
  );
}

export default Katalog;