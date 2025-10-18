import React, { useState } from 'react';
import { computerData } from '../data/computers';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const CompPage = () => {
  const [selectedProduct, setSelectedProduct] = useState([]);

  // Get unique companies to show checkboxes only once per company
  const companies = [...new Set(computerData.map(item => item.company))];

  const companyHandler = (company) => {
    if (selectedProduct.includes(company)) {
      setSelectedProduct(selectedProduct.filter(item => item !== company));
    } else {
      setSelectedProduct([...selectedProduct, company]);
    }
  };

  // Filter computers based on selected companies
  const filteredProduct =
    selectedProduct.length === 0
      ? computerData
      : computerData.filter(item => selectedProduct.includes(item.company));

  return (
    <>
      <Navbar />
      <div className="fullpage">

        {/* Company checkboxes */}
        <div className="pro-selected">
          {companies.map(company => (
            <div className='pro-input' key={company}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedProduct.includes(company)}
                  onChange={() => companyHandler(company)}
                />
                {company}
              </label>
            </div>
          ))}
        </div>

        {/* Display filtered products */}
        <div className='pageSection'>
          {filteredProduct.map(item => (
            <div key={item.id}>
              <Link to={`/computers/${item.id}`}>
                <div className="pageImg">
                  <img src={item.image} alt={item.model} />
                </div>
              </Link>
              <div className="proModel">
                {item.company}, {item.model}
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default CompPage;
