import React from 'react';
import './Vazalar.css';

const VAZALAR_RO_YXATI = [
  {
    id: 1,
    name: 'Фигурная ваза',
    price: '200 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24wl6puUf5.webp'
  },
  {
    id: 2,
    name: 'Темная ваза',
    price: '155 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24vfqmlSAl.webp'
  },
  {
    id: 3,
    name: 'Универсальная ваза',
    price: '110 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24ubqyNIBj.webp'
  },
  {
    id: 4,
    name: 'Изящная ваза',
    price: '110 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24t0b1AoNt.webp'
  },
  {
    id: 5,
    name: 'Цилиндрическая ваза',
    price: '110 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24wl6puUf5.webp'
  },
  {
    id: 6,
    name: 'Широкая ваза',
    price: '110 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq24t0b1AoNt.webp'
  }
];

function Vazalar() {

  const handleOrder = (vazaName) => {
    alert(
      `${vazaName} uchun buyurtma so'rovi qabul qilindi.`
    );
  };

  return (
    <div className="vazalar-page">

      <div className="vazalar-container">

        <span className="vazalar-top-tag">
          VAZALAR
        </span>

        <h1 className="vazalar-title">
          Tayyor sovg'a uchun vazalar
        </h1>

        <p className="vazalar-subtitle">
          Tayyor sovg'a uchun vazalar va kichik aksessuarlar.
        </p>

        <div className="vazalar-grid">

          {VAZALAR_RO_YXATI.map((vaza) => (

            <div
              key={vaza.id}
              className="vaza-card"
            >

              <div className="vaza-image-box">
                <img
                  src={vaza.image}
                  alt={vaza.name}
                  className="vaza-image"
                />
              </div>

              <div className="vaza-details">

                <span className="vaza-mini-tag">
                  Vazalar
                </span>

                <h3 className="vaza-name">
                  {vaza.name}
                </h3>

                <div className="vaza-footer-flex">

                  <span className="vaza-price">
                    {vaza.price}
                  </span>

                  <button
                    className="btn-vaza-buyurtma"
                    onClick={() =>
                      handleOrder(vaza.name)
                    }
                  >
                    Buyurtma
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Vazalar;