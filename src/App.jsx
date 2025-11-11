import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ComplexNavbar } from "./components/Navbar";
import Footer from "./components/Footer";
import Comfort from "./pages/Comfort";
import Sport from "./pages/Sport";
import Docs from "./pages/Docs";
import Contacts from "./pages/Contacts";
import "./utils/i18n";

export default function App() {

  return (
    <BrowserRouter>
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col transition-colors">
        <ComplexNavbar/>
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Comfort />} />
            <Route path="/comfort" element={<Comfort />} />
            <Route path="/sport" element={<Sport />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
