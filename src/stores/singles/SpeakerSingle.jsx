import React from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { speakerData } from "../data/speaker"; // Adjust the path as needed

const SpeakerSingle = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  // Find the speaker by matching id, convert to string for safety
  const product = speakerData.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="ind-section">
          <h2 style={{ textAlign: "center", marginTop: "50px" }}>
            Speaker not found!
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
            src={`/${product.image}`} />
        </div>
        <div className="ind-details space">
          <div className="ind-company">
            <h2>{product.brand}</h2>
          </div>
          <div className="ind-model space">
            <h3>{product.model}</h3>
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

export default SpeakerSingle;
