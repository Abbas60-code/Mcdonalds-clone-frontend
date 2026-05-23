import React, { useState } from 'react';
import './DeliveryOrder.css';

const DeliveryOrder = () => {
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Finding nearest McDonald's for: ${address}`);
  };

  return (
    <div className="delivery-page">
      {/* Header */}
      <header className="delivery-header">
        <div className="delivery-header-inner">
          <div className="mcd-logo">
            <svg viewBox="0 0 40 40" width="40" height="40" fill="#FFC72C">
              <path d="M8 34V10c0-3.3 2.7-6 6-6s6 2.7 6 6v24H8zm12 0V10c0-3.3 2.7-6 6-6s6 2.7 6 6v24H20z"/>
            </svg>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="delivery-main">
        <div className="delivery-card">
          <h1 className="delivery-title">Start your delivery order</h1>

          <form onSubmit={handleSubmit} className="delivery-form">
            <label className="delivery-label">Street Address</label>
            <div className="address-input-wrapper">
              <span className="pin-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="#555">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </span>
              <input
                type="text"
                className="address-input"
                placeholder="Delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <p className="delivery-hint">
              We'll find the <a href="#" className="delivery-link">closest store</a> that can deliver to you.
            </p>
            {address && (
              <button type="submit" className="delivery-btn">Find a McDonald's</button>
            )}
          </form>
        </div>

        {/* Map Illustration */}
        <div className="map-illustration">
          <svg viewBox="0 0 220 180" width="220" height="180">
            {/* Map paper */}
            <g transform="translate(30, 20)">
              {/* Left panel */}
              <polygon points="0,20 70,0 70,140 0,160" fill="#e8e8e8" stroke="#ccc" strokeWidth="1"/>
              {/* Right panel */}
              <polygon points="70,0 150,20 150,160 70,140" fill="#d8d8d8" stroke="#ccc" strokeWidth="1"/>

              {/* Map lines on left */}
              <line x1="10" y1="50" x2="60" y2="38" stroke="#bbb" strokeWidth="2"/>
              <line x1="10" y1="70" x2="60" y2="58" stroke="#bbb" strokeWidth="2"/>
              <line x1="10" y1="90" x2="60" y2="78" stroke="#bbb" strokeWidth="2"/>

              {/* Map lines on right */}
              <line x1="80" y1="50" x2="140" y2="60" stroke="#bbb" strokeWidth="2"/>
              <line x1="80" y1="70" x2="140" y2="80" stroke="#bbb" strokeWidth="2"/>
              <line x1="80" y1="90" x2="140" y2="100" stroke="#bbb" strokeWidth="2"/>

              {/* Pin 1 - top right */}
              <circle cx="120" cy="30" r="10" fill="#888"/>
              <circle cx="120" cy="28" r="5" fill="white"/>
              <polygon points="120,40 115,50 125,50" fill="#888"/>

              {/* Pin 2 - top left */}
              <circle cx="40" cy="15" r="10" fill="#aaa"/>
              <circle cx="40" cy="13" r="5" fill="white"/>
              <polygon points="40,25 35,35 45,35" fill="#aaa"/>

              {/* Pin 3 - center (main pin) */}
              <circle cx="80" cy="75" r="13" fill="#666"/>
              <circle cx="80" cy="72" r="6" fill="white"/>
              <polygon points="80,88 73,102 87,102" fill="#666"/>
            </g>
          </svg>
        </div>
      </main>

      {/* Footer */}
      <footer className="delivery-footer">
        <div className="footer-left">
          <div className="lang-selector">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="#555"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
            <span>English (US)</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="#555"><path d="M7 10l5 5 5-5z"/></svg>
          </div>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Privacy Policy</a>
        </div>
        <div className="footer-right">
          <span>Powered by DoorDash Commerce Platform</span>
          <span>&nbsp;&nbsp;© 2026 Doordash</span>
        </div>
      </footer>
    </div>
  );
};

export default DeliveryOrder;
