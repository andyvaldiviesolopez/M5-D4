import React, { useState } from "react";
import MyBookCard from "../MyBookCard/MyBookCard.jsx";
import RomanceBooks from "../../Books/romance.json";

const AllTheBooks = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="container">
      <input
        type="text"
        placeholder="Cerca libro..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row g-3">
        {RomanceBooks
          .filter((book) =>
            book.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((book) => (
            <div
              key={book.asin}
              className="col-12 col-sm-6 col-md-4 col-lg-3"
            >
              <MyBookCard
                img={book.img}
                title={book.title}
                category={book.category}
                price={book.price}
              />
            </div>
          ))}
      </div>
    </div>
  );
};

export default AllTheBooks;