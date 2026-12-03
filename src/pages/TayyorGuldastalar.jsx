
import React, { useState } from 'react';
import './TayyorGuldastalar.css';

const GULDASTALAR_MALUMOTI = [
  {
    id: 1,
    name: 'Микс гладиолусы 2.0',
    size: 'Диаметр 24см',
    price: '226 500 сум',
    oldPrice: '302 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/02/73/mtjphsjzlDBN.webp'
  },
  {
    id: 2,
    name: 'Лучик',
    size: 'Диаметр 20см',
    price: '245 000 сум',
    oldPrice: null,
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtyc7dvs0XHK.webp'
  },
  {
    id: 3,
    name: 'Улыбка',
    size: 'Диаметр 23см',
    price: '251 000 сум',
    oldPrice: null,
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtyc8levxAd1.webp'
  },
  {
    id: 4,
    name: 'Спрей',
    size: 'Диаметр 22см',
    price: '258 000 сум',
    oldPrice: '344 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4c3y1mb2yh.webp'
  },
  {
    id: 5,
    name: 'Лавандер',
    size: 'Диаметр 27см',
    price: '263 500 сум',
    oldPrice: '310 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtycca1sx1Uh.webp'
  },
  {
    id: 6,
    name: 'Солнце',
    size: 'Диаметр 24см',
    price: '284 250 сум',
    oldPrice: '379 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4bxxs7nCbd.webp'
  },
  {
    id: 7,
    name: 'Холод',
    size: 'Диаметр 22см',
    price: '287 000 сум',
    oldPrice: null,
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtyca3b1s0dD.webp'
  },
  {
    id: 8,
    name: 'Мгновение',
    size: 'Диаметр 30см',
    price: '314 250 сум',
    oldPrice: '419 000 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/02/73/mtjpuv9ybjL5.webp'
  },
    {
    id: 5,
    name: 'Лавандер',
    size: 'Диаметр 24см',
    price: '391 000 сум',
    oldPrice: '371 450 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/12/73/mtycb699T9a6.webp'
  },
  {
    id: 6,
    name: 'Солнце',
    size: 'Диаметр 33см',
    price: '505 000 сум',
    oldPrice: '438 750 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/08/22/73/mt4gwun4V7RU.webp'
  },
  {
    id: 7,
    name: 'Холод',
    size: 'Диаметр 36см',
    price: '605 000 сум',
    oldPrice: '453 750 сум',
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/02/73/mtjpt8c1vJDf.webp'
  },
  {
    id: 8,
    name: 'Мгновение',
    size: 'Диаметр 32см',
    price: '494 000 сум',
    oldPrice: null,
    image: 'https://object.uz-tas-1.pscloud.io/foyd-photo/2026/09/13/9/mtzggkzdq8hg.webp'
  }
];

function TayyorGuldastalar() {
  const [selectedFilter, setSelectedFilter] = useState('');

  const handleOrder = (name) => {
    alert(
      `${name} guldastasi uchun buyurtma so'rovi qabul qilindi.`
    );
  };

  const filtrlanganGuldastalar =
    selectedFilter === 'chegirma'
      ? GULDASTALAR_MALUMOTI.filter(
          (buket) => buket.oldPrice
        )
      : selectedFilter === '400-gacha'
      ? GULDASTALAR_MALUMOTI.filter(
          (buket) => parseInt(buket.price.replace(/\D/g, '')) <= 400000
        )
      : selectedFilter === '400-900'
      ? GULDASTALAR_MALUMOTI.filter(
          (buket) => {
            const price = parseInt(
              buket.price.replace(/\D/g, '')
            );

            return price >= 400000 && price <= 900000;
          }
        )
      : selectedFilter === '900-yuqori'
      ? GULDASTALAR_MALUMOTI.filter(
          (buket) =>
            parseInt(buket.price.replace(/\D/g, '')) > 900000
        )
      : GULDASTALAR_MALUMOTI;

  return (
    <div className="guldasta-page">

      <div className="guldasta-container">

        <span className="guldasta-top-tag">
          SOTUVDAGI BUKETLAR
        </span>

        <h1 className="guldasta-title">
          Sotuvdagi buketlar
        </h1>

        <p className="guldasta-subtitle">
          Sotib olish uchun ariza qoldirish mumkin bo'lgan
          dolzarb buket va kompozitsiyalar.
        </p>

        <div className="guldasta-layout">


          <aside className="filter-sidebar">

            <h3>Narx</h3>

            <div className="filter-group">

              <label className="filter-item">

                <input
                  type="radio"
                  name="price-filter"
                  value="400-gacha"
                  checked={selectedFilter === '400-gacha'}
                  onChange={(e) =>
                    setSelectedFilter(e.target.value)
                  }
                />

                <span>
                  400 000 gacha
                </span>

              </label>

              <label className="filter-item">

                <input
                  type="radio"
                  name="price-filter"
                  value="400-900"
                  checked={selectedFilter === '400-900'}
                  onChange={(e) =>
                    setSelectedFilter(e.target.value)
                  }
                />

                <span>
                  400 000 - 900 000
                </span>

              </label>

              <label className="filter-item">

                <input
                  type="radio"
                  name="price-filter"
                  value="900-yuqori"
                  checked={selectedFilter === '900-yuqori'}
                  onChange={(e) =>
                    setSelectedFilter(e.target.value)
                  }
                />

                <span>
                  900 000 dan yuqori
                </span>

              </label>

              <label className="filter-item border-top-filter">

                <input
                  type="radio"
                  name="price-filter"
                  value="chegirma"
                  checked={selectedFilter === 'chegirma'}
                  onChange={(e) =>
                    setSelectedFilter(e.target.value)
                  }
                />

                <span>
                  Chegirma bo'yicha
                </span>

              </label>

              {selectedFilter && (
                <button
                  className="clear-filter"
                  onClick={() => setSelectedFilter('')}
                >
                  Filterni tozalash
                </button>
              )}

            </div>

          </aside>

          <main className="guldasta-grid">

            {filtrlanganGuldastalar.length > 0 ? (

              filtrlanganGuldastalar.map((buket) => (

                <div
                  key={buket.id}
                  className="buket-card-item"
                >


                  <div className="buket-img-wrapper">

                    <img
                      src={buket.image}
                      alt={buket.name}
                      className="buket-image"
                    />

                  </div>


                  <div className="buket-info-content">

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

                      {buket.oldPrice && (
                        <span className="buket-old-price">
                          {buket.oldPrice}
                        </span>
                      )}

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

              ))

            ) : (

              <div className="no-products">
                <h3>Buketlar topilmadi</h3>

                <p>
                  Ushbu narx oralig'ida buket mavjud emas.
                </p>

                <button
                  className="clear-filter"
                  onClick={() => setSelectedFilter('')}
                >
                  Filterni tozalash
                </button>
              </div>

            )}

          </main>

        </div>

      </div>

    </div>
  );
}

export default TayyorGuldastalar;

