import React from 'react'
import Card from 'react-bootstrap/Card';
import MyBookCard from '../MyBookCard/MyBookCard.jsx';
import RomanceBooks from "../../Books/romance.json"

const AllTheBooks = () => {

  const allTheBooks = RomanceBooks.map((book) => (
    <div key={book.asin} className="col-12 col-sm-6 col-md-4 col-lg-3">
      <MyBookCard
        img={book.img}
        title={book.title}
        category={book.category}
        price={book.price}
        key={book.asin}
      />
    </div>
  ))

  return (
    <div className="containter">
      <div className="row g-3">
          {allTheBooks}
        </div>
      </div>
  )
}

export default AllTheBooks
