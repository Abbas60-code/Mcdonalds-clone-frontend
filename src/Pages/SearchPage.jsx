import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './SearchPage.css';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const mockResults = [
    { title: 'Big Mac®', type: 'Menu Item', link: '#' },
    { title: 'MyMcDonald\'s Rewards', type: 'Program', link: '/rewards' },
    { title: 'McDonald\'s Careers', type: 'Careers', link: 'https://careers.mcdonalds.com/' },
    { title: 'Download the App', type: 'Page', link: '/download-app' },
    { title: 'Deals & Specials', type: 'Page', link: '/deals' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearched(true);
    }
  };

  const filteredResults = mockResults.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.type.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="app">
      <Navbar />

      <section className="search-page-section container">
        <div className="search-header">
          <h1>Search</h1>
          <form className="search-form-large" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="What are you looking for?"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearched(false);
              }}
              autoFocus
            />
            <button type="submit" className="btn btn-yellow">Search</button>
          </form>
        </div>

        {searched && (
          <div className="search-results-area">
            <p className="results-count">
              {filteredResults.length} result(s) for "{query}"
            </p>

            {filteredResults.length > 0 ? (
              <div className="search-results-list">
                {filteredResults.map((res, i) => (
                  <div className="search-result-item" key={i}>
                    <span className="result-type">{res.type}</span>
                    <h3><a href={res.link}>{res.title}</a></h3>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <h2>We didn't find anything matching "{query}"</h2>
                <p>Try searching for menu items, deals, or other features.</p>
                <div className="popular-searches">
                  <p>Popular Searches:</p>
                  <div className="popular-tags">
                    <button onClick={() => { setQuery('Big Mac'); setSearched(true); }}>Big Mac</button>
                    <button onClick={() => { setQuery('App'); setSearched(true); }}>App</button>
                    <button onClick={() => { setQuery('Rewards'); setSearched(true); }}>Rewards</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default SearchPage;
