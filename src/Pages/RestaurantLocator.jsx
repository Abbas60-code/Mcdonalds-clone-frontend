import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './RestaurantLocator.css';

const RestaurantLocator = () => {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query) {
      setSearched(true);
    }
  };

  return (
    <div className="app">
      <Navbar />

      <section className="locator-section">
        <div className="locator-sidebar">
          <h1>Find a McDonald's</h1>
          
          <form className="locator-form" onSubmit={handleSearch}>
            <div className="search-bar-wrap">
              <input
                type="text"
                placeholder="Zip or City & State"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="locator-input"
              />
              <button type="submit" className="locator-btn">Search</button>
            </div>
            <button type="button" className="locate-me-btn">
              <span>📍</span> Locate Me
            </button>
          </form>

          <div className="locator-results">
            {!searched ? (
              <div className="locator-empty">
                <p>Enter a location to find nearby McDonald's.</p>
              </div>
            ) : (
              <div className="results-list">
                <p className="results-count">3 restaurants found near {query}</p>
                {[
                  { name: 'McDonald\'s - Downtown', address: '123 Main St', distance: '0.8 mi', open: true },
                  { name: 'McDonald\'s - Westside', address: '456 West Ave', distance: '1.5 mi', open: true },
                  { name: 'McDonald\'s - Highway 1', address: '789 Highway 1', distance: '3.2 mi', open: false }
                ].map((res, i) => (
                  <div className="result-card" key={i}>
                    <h3>{res.name}</h3>
                    <p className="res-address">{res.address}</p>
                    <p className="res-dist">{res.distance}</p>
                    <div className="res-status">
                      {res.open ? <span className="status-open">Open Now</span> : <span className="status-closed">Closed</span>}
                    </div>
                    <div className="res-actions">
                      <Link to="/pickup" className="btn btn-yellow btn-small" style={{ textDecoration: 'none', display: 'inline-block' }}>Order Now</Link>
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(res.address)}`} target="_blank" rel="noreferrer" className="btn btn-light btn-small" style={{ textDecoration: 'none', display: 'inline-block' }}>Directions</a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="locator-map">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: '500px' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Restaurant Locator Map"
          ></iframe>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RestaurantLocator;
