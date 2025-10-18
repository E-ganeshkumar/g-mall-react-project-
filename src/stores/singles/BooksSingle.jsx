import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { booksData } from "../data/books";

const BooksSingle = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  // ✅ Fixed: match string to string
  const product = booksData.find((item) => item.id === id);

  console.log("URL Param ID:", id);
  console.log("Matched Product:", product);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="ind-section">
          <h2 style={{ textAlign: "center", marginTop: "50px" }}>
            Book not found!
          </h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="ind-section">
        <div className="ind-image">
          <img
            src={`/${product.image}`} // expects image in public/assets/Books/
            alt={product.title}
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>
        <div className="ind-details space">
          <div className="ind-company">
            <h2>{product.title}</h2>
          </div>
          <div className="ind-model space">
            <h3>{product.author}</h3>
          </div>
          <div className="ind-price space">
            <h2>₹{product.price}</h2>
          </div>
          <div className="ind-desc space">
            <p>{product.description}</p>
          </div>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </>
  );
};

export default BooksSingle;
