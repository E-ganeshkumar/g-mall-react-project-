import React, { useState } from 'react';
import { speakerData } from '../data/speaker'; // make sure this file and import is correct
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Speakerpage = () => {
  const [selectedProduct, setSelectedProduct] = useState([]);

  const brands = [...new Set(speakerData.map(item => item.brand))];

  const companyHandler = (brand) => {
    if (selectedProduct.includes(brand)) {
      setSelectedProduct(selectedProduct.filter(item => item !== brand));
    } else {
      setSelectedProduct([...selectedProduct, brand]);
    }
  };

  const filteredProduct =
    selectedProduct.length === 0
      ? speakerData
      : speakerData.filter(item => selectedProduct.includes(item.brand));

  // Debug logs
  console.log('All brands:', brands);
  console.log('Selected brands:', selectedProduct);
  console.log('Filtered items:', filteredProduct);

  return (
    <>
      <Navbar />
      <div className="fullpage">
        <div className="pro-selected">
          {brands.map((brand) => (
            <div className="pro-input" key={brand}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedProduct.includes(brand)}
                  onChange={() => companyHandler(brand)}
                />
                {brand}
              </label>
            </div>
          ))}
        </div>

        <div className="pageSection">
          {filteredProduct.map((item) => (
            <div key={item.id}>
              <Link to={`/speaker/${item.id}`}>
                <div className="pageImg">
                  <img src={item.image} alt={item.model} />
                </div>
              </Link>
              <div className="proModel">
                {item.brand}, {item.model}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Speakerpage;
