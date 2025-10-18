import React, { useState } from 'react';
import { tvData } from '../data/tv';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Tvpage = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);

  const brandHandler = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((item) => item !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const filteredProducts =
    selectedBrands.length === 0
      ? tvData
      : tvData.filter((item) => selectedBrands.includes(item.brand));

  // Unique brands for filter list
  const uniqueBrands = [...new Set(tvData.map((tv) => tv.brand))];

  return (
    <>
      <Navbar />
      <div className="fullpage">
        {/* Brand Filters */}
        <div className="pro-selected">
          {uniqueBrands.map((brand) => (
            <div className="pro-input" key={brand}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => brandHandler(brand)}
                />
                {brand}
              </label>
            </div>
          ))}
        </div>

        {/* Product Grid */}
        <div className="pageSection">
          {filteredProducts.map((item) => (
            <div key={item.id} className="pageItem">
              <Link to={`/tv/${item.id}`}>
                <div className="pageImg">
                  <img
                    src={`/${item.image}`} // Correct path relative to /public
                    alt={`${item.brand} ${item.model}`}
                  />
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

export default Tvpage;
