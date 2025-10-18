import React, { useState } from 'react';
import { booksData } from '../data/books';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const Bookspage = () => {
  const [selectedAuthors, setSelectedAuthors] = useState([]);

  // Handle checkbox toggle
  const authorHandler = (author) => {
    if (selectedAuthors.includes(author)) {
      setSelectedAuthors(selectedAuthors.filter(item => item !== author));
    } else {
      setSelectedAuthors([...selectedAuthors, author]);
    }
  };

  // Get unique authors for checkbox filters
  const uniqueAuthors = [...new Set(booksData.map(book => book.author))];

  // Filter books by selected authors
  const filteredBooks = selectedAuthors.length === 0
    ? booksData
    : booksData.filter(book => selectedAuthors.includes(book.author));

  return (
    <>
      <Navbar />
      <div className="fullpage">

        {/* ✅ Author Checkboxes */}
        <div className="pro-selected">
          {uniqueAuthors.map((author) => (
            <div className='pro-input' key={author}>
              <label>
                <input
                  type="checkbox"
                  checked={selectedAuthors.includes(author)}
                  onChange={() => authorHandler(author)}
                />
                {author}
              </label>
            </div>
          ))}
        </div>

        {/* ✅ Filtered Books Display */}
        <div className='pageSection'>
          {filteredBooks.map((book) => (
            <div key={book.id}>
              <Link to={`/books/${book.id}`}>
                <div className="pageImg">
                  <img
                    src={`/${book.image}`} // Make sure images are in public/assets/Books/
                    alt={book.title}
                    style={{ width: '150px', height: 'auto' }}
                  />
                </div>
              </Link>
              <div className="proModel">
                {book.author}, {book.title}
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Bookspage;
