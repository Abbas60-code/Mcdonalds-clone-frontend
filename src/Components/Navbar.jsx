import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import OrderModal from './OrderModal';

const Navbar = () => {
  const [showModal, setShowModal] = useState(false);
  const [showLang, setShowLang] = useState(false);
  const [showMenuDropdown, setShowMenuDropdown] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('English');

  const menuCategories = [
    { name: 'The BIG ARCH™', slug: 'big-arch' },
    { name: 'Extra Value Meals', slug: 'extra-value-meals' },
    { name: 'McValue®', slug: 'mcvalue' },
    { name: 'Breakfast', slug: 'breakfast' },
    { name: 'Burgers', slug: 'burgers' },
    { name: 'Chicken & Fish Sandwiches', slug: 'chicken-and-fish-sandwiches' },
    { name: 'McNuggets® & McCrispy® Strips', slug: 'mcnuggets-and-mccrispy-strips' },
    { name: 'Snack Wrap®', slug: 'snack-wrap' },
    { name: 'Fries & Sides', slug: 'fries-sides' },
    { name: 'Happy Meal®', slug: 'happy-meal' },
    { name: 'Sweets & Treats', slug: 'sweets-treats' },
    { name: 'McCafé® Coffees', slug: 'mccafe-coffees' },
    { name: 'Beverages', slug: 'drinks' },
    { name: 'Sauces & Condiments', slug: 'sauces-and-condiments' }
  ];

  return (
    <>
      <header className="navbar-container" onMouseLeave={() => setShowMenuDropdown(false)}>
        <div className="top-bar container">
          <div className="top-links-left">
            <div className="lang-dropdown-wrapper">
              <button className="lang-toggle" onClick={() => setShowLang(!showLang)}>
                {lang} <span className="arrow-down">▼</span>
              </button>
              {showLang && (
                <div className="lang-dropdown">
                  <button onClick={() => { setLang('English'); setShowLang(false); }}>English</button>
                  <button onClick={() => { setLang('Español'); setShowLang(false); }}>Español</button>
                </div>
              )}
            </div>
            <Link to="/email-signup">Sign Up for Email</Link>
            <a href="https://careers.mcdonalds.com/" target="_blank" rel="noreferrer">Careers</a>
          </div>
          <div className="top-links-right">
            <Link to="/search" className="search-link">Search</Link>
            <Link to="/restaurant-locator" className="location-link">
              <span className="location-pin">📍</span> Change your Location
            </Link>
            <button
              className="btn btn-yellow order-btn"
              onClick={() => setShowModal(true)}
            >
              Order Now
            </button>
          </div>
        </div>

        <div className="main-nav container">
          <div className="logo">
            <Link to="/">
              <img
                src="/logo.jpg"
                alt="McDonald's Logo"
                width="40"
              />
            </Link>
          </div>
          
          <button 
            className="mobile-menu-toggle" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>

          <nav className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
            <ul>
              <li 
                className="mega-menu-trigger"
                onMouseEnter={() => setShowMenuDropdown(true)}
              >
                <Link to="/full-menu" onClick={() => setShowMenuDropdown(false)}>
                  Our Menu <span className="arrow-down">▼</span>
                </Link>
                
                {/* Mega Menu Dropdown */}
                {showMenuDropdown && (
                  <div className="mega-menu-dropdown">
                    <div className="mega-menu-content container">
                      <div className="mega-menu-grid">
                        {menuCategories.map((cat, i) => (
                          <Link key={i} to={`/full-menu/${cat.slug}`} className="mega-menu-item" onClick={() => setShowMenuDropdown(false)}>
                            {cat.name}
                          </Link>
                        ))}
                      </div>
                      <div className="mega-menu-footer">
                        <Link to="/full-menu" className="btn btn-yellow" onClick={() => setShowMenuDropdown(false)}>
                          View Full Menu
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>
              <li><Link to="/download-app" onClick={() => setIsMobileMenuOpen(false)}>Download App</Link></li>
              <li><Link to="/rewards" onClick={() => setIsMobileMenuOpen(false)}>MyMcDonald's Rewards</Link></li>
              <li><Link to="/deals" onClick={() => setIsMobileMenuOpen(false)}>Exclusive Deals</Link></li>
              <li><Link to="/about-food" onClick={() => setIsMobileMenuOpen(false)}>About Our Food</Link></li>
              <li><Link to="/gift-cards" onClick={() => setIsMobileMenuOpen(false)}>Gift Cards</Link></li>
              <li className="mobile-only-btn">
                <button
                  className="btn btn-yellow order-btn"
                  onClick={() => { setShowModal(true); setIsMobileMenuOpen(false); }}
                  style={{ width: '100%', marginTop: '10px' }}
                >
                  Order Now
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Order Modal */}
      {showModal && <OrderModal onClose={() => setShowModal(false)} />}
    </>
  );
};

export default Navbar;
