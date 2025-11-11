import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function Sport() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch("https://688b48e92a52cabb9f51071f.mockapi.io/3eok2pok3r/title")
      .then((res) => res.json())
      .then(setCars);
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto p-6 grid md:grid-cols-3 sm:grid-cols-2 gap-6">
      {cars.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </div>
  );
}
