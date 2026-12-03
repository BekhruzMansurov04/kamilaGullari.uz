
import React from 'react';
import './PochtaKartalari.css';

const OTKRITKALAR_RO_YXATI = [
  {
    id: 1,
    text: 'Просто потому, что люблю тебя, сестрёнка.',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25rtglkRUj.webp'
  },
  {
    id: 2,
    text: 'Для мира ты просто "мама", а для нас ты весь мир.',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25r69qDgvF.webp'
  },
  {
    id: 3,
    text: 'Спасибо за всё, чему ты научила',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25qlusBLi6.webp'
  },
  {
    id: 4,
    text: 'Спасибо, что ты моя мама.',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25ovg56vey.webp'
  },
  {
    id: 5,
    text: 'Моей доченьке (Вариант 1)',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25o2inSoGh.webp'
  },
  {
    id: 6,
    text: 'Моей доченьке (Вариант 2)',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25nfqyE4Ie.webp'
  },
  {
    id: 7,
    text: 'Любимой жене',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25mu0b0tNA.webp'
  },
  {
    id: 8,
    text: 'Спасибо, что ты моя семья.',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/06/06/8/mq25k6dmNrw9.webp'
  }
];

function PochtaKartalari() {

  const handleOrder = (id) => {
    alert(
      `${id}-raqamli otkritka buyurtmaga qo'shildi.`
    );
  };

  return (
    <div className="otkritka-page">

      <div className="otkritka-container">


        <span className="otkritka-top-tag">
          OTKRITKALAR
        </span>

        <h1 className="otkritka-title">
          Buketlar uchun otkritkalar
        </h1>

        <p className="otkritka-subtitle">
          Gullarga qo'shish mumkin bo'lgan mualliflik
          otkritkalari.
        </p>

        <div className="otkritka-grid">

          {OTKRITKALAR_RO_YXATI.map((item) => (

            <div
              key={item.id}
              className="otkritka-card"
            >


              <div className="otkritka-image-box">

                <img
                  src={item.image}
                  alt={`Otkritka ${item.id}`}
                  className="otkritka-image"
                />

              </div>

              <div className="otkritka-details">

                <p className="otkritka-quote">
                  “{item.text}”
                </p>

                <span className="otkritka-mini-tag">
                  Otkritkalar
                </span>

                <h3 className="otkritka-name">
                  Открытка
                </h3>

                <div className="otkritka-footer-flex">

                  <span className="otkritka-price">
                    10 000 сум
                  </span>

                  <button
                    className="btn-otkritka-buyurtma"
                    onClick={() =>
                      handleOrder(item.id)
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


export default PochtaKartalari;