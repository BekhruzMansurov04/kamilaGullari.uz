import React from 'react';
import './Chegirma.css';

// Chegirmadagi guldastalar
const CHEGIRMALI_BUKETLAR = [
  {
    id: 1,
    name: "Микс гладиолусы 2.0",
    size: "Диаметр 24см",
    price: "226 500 сум",
    oldPrice: "302 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/02/73/mtjphsjzlDBN.webp"
  },
  {
    id: 2,
    name: "Спрей",
    size: "Диаметр 22см",
    price: "258 000 сум",
    oldPrice: "344 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtyc7dvs0XHK.webp"
  },
  {
    id: 3,
    name: "Лавандер",
    size: "Диаметр 27см",
    price: "263 500 сум",
    oldPrice: "310 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtyc8levxAd1.webp"
  },
  {
    id: 4,
    name: "Солнце",
    size: "Диаметр 24см",
    price: "284 250 сум",
    oldPrice: "379 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4c3y1mb2yh.webp"
  },
  {
    id: 5,
    name: "Мгновение",
    size: "Диаметр 30см",
    price: "314 250 сум",
    oldPrice: "419 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtycca1sx1Uh.webp"
  },
  {
    id: 6,
    name: "Облако",
    size: "Диаметр 33см",
    price: "438 750 сум",
    oldPrice: "585 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4bxxs7nCbd.webp"
  },
  {
    id: 7,
    name: "Воздушный",
    size: "Диаметр 36см",
    price: "453 750 сум",
    oldPrice: "605 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtyca3b1s0dD.webp"
  },
  {
    id: 8,
    name: "Зефир",
    size: "Диаметр 35см",
    price: "476 250 сум",
    oldPrice: "635 000 сум",
    image: "https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/02/73/mtjpuv9ybjL5.webp"
  }
];

function Chegirma() {

  const handleOrder = (name) => {
    alert(
      `${name} guldastasi chegirma narxida buyurtmaga qo'shildi.`
    );
  };

  return (
    <div className="chegirma-page">

      <div className="chegirma-container">


        <section className="sodiqlik-hero">

          <div className="sodiqlik-text-side">

            <span className="chegirma-top-tag">
              SODIQLIK TIZIMI
            </span>

            <h1 className="chegirma-main-title">
              Ro'yxatdan keyin 10% chegirma
            </h1>

            <p className="chegirma-description">
              Sodiqlik tizimimizdan foydalanish uchun Telegram
              botida ro'yxatdan o'ting. Ro'yxatdan o'tgandan keyin
              10% chegirma olasiz, har bir xariddan so'ng chegirma
              miqdori oshib boradi.
            </p>

            <button
              className="btn-telegram-reg"
              onClick={() =>
                window.open('https://t.me', '_blank')
              }
            >
              Botda ro'yxatdan o'tish
            </button>

          </div>

          <div className="sodiqlik-card-side">

            <div className="percent-badge-box">

              <span className="big-percent">
                10%
              </span>

              <span className="percent-label">
                boshlang'ich chegirma
              </span>

            </div>

            <div className="steps-list">

              <div className="step-item-mini">
                <span className="step-num-mini">
                  1
                </span>

                <p>
                  Quyidagi havola orqali Telegram botga o'ting.
                </p>
              </div>

              <div className="step-item-mini">
                <span className="step-num-mini">
                  2
                </span>

                <p>
                  Ro'yxatdan o'ting va 10% boshlang'ich
                  chegirma oling.
                </p>
              </div>

              <div className="step-item-mini">
                <span className="step-num-mini">
                  3
                </span>

                <p>
                  Har bir xariddan keyin chegirmangiz oshib boradi.
                </p>
              </div>

            </div>

          </div>

        </section>

        <section className="chegirma-buketlar-section">

          <div className="chegirma-section-header">

            <div>

              <span className="chegirma-top-tag">
                MAXSUS NARXDAGI BUKETLAR
              </span>

              <h2 className="chegirma-section-title">
                Hozir chegirmadagi buketlar
              </h2>

              <p className="chegirma-section-subtitle">
                Bu yerda sotuvdagi narxi pasaytirilgan dolzarb
                buketlar ko'rsatiladi.
              </p>

            </div>

            <button
              className="btn-view-all-offers"
              onClick={() =>
                window.location.href = '/tayyor-guldastalar'
              }
            >
              Sotuvdagi buketlarni ko'rish
            </button>

          </div>

          <div className="chegirma-grid">

            {CHEGIRMALI_BUKETLAR.map((buket) => (

              <div
                key={buket.id}
                className="chegirma-card-item"
              >

                <div className="chegirma-img-wrapper">

                  <img
                    src={buket.image}
                    alt={buket.name}
                    className="chegirma-buket-image"
                  />

                </div>

                <div className="chegirma-info-content">

                  <span className="buket-mini-tag">
                    Sotuvdagi buketlar
                  </span>

                  <h3 className="buket-main-name">
                    {buket.name}
                  </h3>

                  <span className="buket-size-text">
                    {buket.size}
                  </span>

                  <div className="buket-price-section">

                    <span className="buket-old-price">
                      {buket.oldPrice}
                    </span>

                    <span className="buket-current-price">
                      {buket.price}
                    </span>

                  </div>

                  <button
                    className="btn-buket-order"
                    onClick={() =>
                      handleOrder(buket.name)
                    }
                  >
                    Buyurtma
                  </button>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>

    </div>
  );
}

export default Chegirma;