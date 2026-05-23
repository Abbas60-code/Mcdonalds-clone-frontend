import React, { useState } from 'react';
import './PickupOrder.css';

const PickupOrder = () => {
  const [step, setStep] = useState('scan'); // 'scan' or 'app'

  return (
    <div className="pickup-page">
      {/* Header */}
      <header className="pickup-header">
        <div className="pickup-header-inner">
          <div className="mcd-logo-red">
            <img
              src="/logo.jpg"
              alt="McDonald's"
              width="36"
              height="36"
            />
          </div>
        </div>
      </header>

      <main className="pickup-main">
        <div className="pickup-card">
          <h1 className="pickup-title">Order Pickup</h1>
          <p className="pickup-subtitle">Pick up your order in-store the easy way</p>

          {/* Steps */}
          <div className="pickup-steps">
            {/* Step 1 */}
            <div className="pickup-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <strong>Download the McDonald's App</strong>
                <p>Get the app and sign in to your MyMcDonald's Rewards account to start earning points.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="pickup-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <strong>Place your order</strong>
                <p>Browse the full menu and customize your order exactly how you like it.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="pickup-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <strong>Scan &amp; Earn Points</strong>
                <p>Scan the QR code in the app when you pick up to earn 100 points per $1 spent.*</p>
              </div>
            </div>
          </div>

          {/* QR / App Download */}
          <div className="pickup-actions">
            <a
              href="https://mcdonalds.smart.link/moyl5bn2q"
              target="_blank"
              rel="noreferrer"
              className="pickup-btn"
            >
              📱 Download the App
            </a>
            <p className="pickup-hint">Available on the App Store and Google Play</p>
          </div>
        </div>

        {/* Illustration */}
        <div className="pickup-illustration">
          <img src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/publication/1col-publication_McDelivery_EarnPoints_Desktop.jpg" alt="Order Pickup via App" style={{ maxWidth: '100%', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
        </div>
      </main>

      {/* Footer */}
      <footer className="pickup-footer">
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
          <span>Powered by McDonald's App</span>
          <span>&nbsp;&nbsp;© 2026 McDonald's</span>
        </div>
      </footer>
    </div>
  );
};

export default PickupOrder;
