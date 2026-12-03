import React from 'react';
import './Gamxorlik.css';

const PARVARISH_BOSQICHLARI = [
  {
    id: "01",
    title: "O'ralgan qog'ozni olib tashlang",
    text: "Agar guldasta qog'oz yoki boshqa qadoqda o'ralgan bo'lsa, gullarni suvga joylashtirishdan oldin uni olib tashlash tavsiya etiladi."
  },
  {
    id: "02",
    title: "Gul poyalarini yangidan kesing",
    text: "Agar poya daraxtsimon bo'lsa, masalan gortenziya yoki siren, qiyshiq kesma qiling va uni ikkiga ajrating. Agar bu bahor gullari, masalan lolalar yoki giatsintlar bo'lsa, tekis kesing. Kesimni har kuni yangilab turing."
  },
  {
    id: "03",
    title: "Chrysal o'g'itidan foydalaning",
    text: "Chrysal - gullar uchun o'g'it. Bir paket Chrysalni 0,5 litr suvga aralashtiring. Gullarni kesib bo'lgach, ularni o'g'itli suvga joylashtiring. Chrysal ishlatilganda suvni almashtirish shart emas. Agar Chrysal ishlatmasangiz, suvni har kuni almashtirish muhim."
  },
  {
    id: "04",
    title: "Guldon uchun joy tanlang",
    text: "Keskin harorat o'zgarishi bo'lmagan salqin joyni tanlang: masalan, stol ustida, shamol va to'g'ridan-to'g'ri quyosh nurlaridan uzoqda."
  },
  {
    id: "05",
    title: "Buketga suv sepib turing",
    text: "Yaxshiroq parvarish qilish uchun buketga purkagichdan toza suv sepib turishingiz mumkin. Deyarli barcha kesilgan gullar namlikni yaxshi ko'radi, shuning uchun kuniga 1-2 marta suv sepish ularning go'zalligini saqlashga yordam beradi."
  }
];

function Gamxorlik() {
  return (
    <div className="parvarish-page">

      <div className="parvarish-container">

        <header className="parvarish-header">

          <div className="header-text-side">

            <span className="header-mini-tag">
              PARVARISH YO'RIQNOMASI
            </span>

            <h1 className="header-main-title">
              Buket yangiligini qanday uzoqroq saqlash mumkin
            </h1>

            <p className="header-description">
              Bir necha oddiy qadamlar gullarning uzoqroq yangi,
              tartibli va chiroyli turishiga yordam beradi.
            </p>

            <button
              className="btn-select-bouquet"
              onClick={() => window.location.href = '/katalog'}
            >
              Buket tanlash
            </button>

          </div>


          <div className="header-image-side">
            <div className="bouquet-preview-box">

              <img
                src="https://kamilas.uz/catalog/kamilas-wp/7316-7309-01.jpg"
                alt="Guldasta parvarishi"
                className="bouquet-preview-image"
              />

            </div>
          </div>

        </header>

        <section className="steps-grid">

          {PARVARISH_BOSQICHLARI.map((step) => (

            <div
              key={step.id}
              className="step-card"
            >

              <div className="step-number">
                {step.id}
              </div>

              <div className="step-content-box">

                <h3 className="step-title">
                  {step.title}
                </h3>

                <p className="step-text">
                  {step.text}
                </p>

              </div>

            </div>

          ))}

        </section>

        <section className="parvarish-action-banner">

          <div className="banner-text-content">

            <span className="banner-mini-tag">
              GULLAR UZOQROQ QUVONTIRSIN
            </span>

            <h2 className="banner-title">
              Kamila's
            </h2>

            <p className="banner-desc">
              Agar buket nozik mavsumiy gullardan tuzilgan bo'lsa,
              menejerdan qo'shimcha parvarish tavsiyalarini so'rang.
            </p>

          </div>

          <button
            className="btn-banner-write"
            onClick={() =>
              alert('Menejer bilan bog\'lanish oynasi')
            }
          >
            Yozish
          </button>

        </section>

      </div>

    </div>
  );
}

export default Gamxorlik;