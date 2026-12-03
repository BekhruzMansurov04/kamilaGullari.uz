
import React from 'react';
import './UlgurjiGullar.css';

const OPTOV_GULLAR = [
  {
    id: 1,
    name: 'Хризантема кустовая',
    status: 'mavjud: 27 dona',
    price: '12 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/07/08/73/mrbry4s2osdR.webp'
  },
  {
    id: 2,
    name: 'диантус',
    status: 'mavjud: 140 dona',
    price: '27 200 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/07/08/73/mrc7roe3lCO2.webp'
  },
  {
    id: 3,
    name: 'эвкалипт',
    status: 'mavjud: 182 dona',
    price: '19 200 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/07/08/73/mrc7qtw8JuPr.webp'
  }

];

function UlgurjiGullar() {

  const handleOrder = (flowerName) => {
    alert(
      `${flowerName} uchun ulgurji buyurtma so'rovi qabul qilindi.`
    );
  };

  return (
    <div className="ulgurji-page">

      <div className="ulgurji-container">


        <span className="top-tag">
          ULGURJI GULLAR
        </span>

        <h1 className="main-title">
          Ulgurji gullar
        </h1>

        <p className="main-subtitle">
          Ulgurji narxdagi yangi gullar.
        </p>

 
        <div className="alert-banner">
          Minimal buyurtma - 20 dona.
        </div>


        <div className="flowers-grid">

          {OPTOV_GULLAR.map((gul) => (

            <div
              key={gul.id}
              className="flower-card"
            >


              <div className="flower-image-box">

                <img
                  src={gul.image}
                  alt={gul.name}
                  className="flower-image"
                />

              </div>


              <div className="flower-details">

                <span className="card-mini-tag">
                  Ulgurji gullar
                </span>

                <h3 className="flower-name">
                  {gul.name}
                </h3>

                <span className="flower-status">
                  {gul.status}
                </span>


                <div className="card-footer-flex">

                  <span className="flower-price">
                    {gul.price}
                  </span>

                  <button
                    className="btn-buyurtma"
                    onClick={() =>
                      handleOrder(gul.name)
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

export default UlgurjiGullar;

