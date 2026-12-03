import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Haqida from "./pages/Haqida";
import Katalog from "./pages/Katalog";
import Chegirma from "./pages/Chegirma";
import Gamxorlik from "./pages/Gamxorlik";
import TayyorGuldastalar from "./pages/TayyorGuldastalar";
import UlgurjiGullar from "./pages/UlgurjiGullar";
import Vazalar from "./pages/Vazalar";
import PochtaKartalari from "./pages/PochtaKartalari";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Katalog />} />
        <Route path="/katalog" element={<Katalog />} />

        <Route path="/haqida" element={<Haqida />} />

        <Route path="/chegirma" element={<Chegirma />} />

        <Route path="/gamxorlik" element={<Gamxorlik />} />

        <Route
          path="/tayyor-guldastalar"
          element={<TayyorGuldastalar />}
        />

        <Route
          path="/ulgurji-gullar"
          element={<UlgurjiGullar />}
        />

        <Route path="/vazalar" element={<Vazalar />} />

        <Route
          path="/pochta-kartalari"
          element={<PochtaKartalari />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;