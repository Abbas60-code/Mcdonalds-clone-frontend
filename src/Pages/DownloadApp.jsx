import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './DownloadApp.css';

const features = [
  {
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#FFC72C"/>
        <text x="24" y="31" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#1a1a1a">🍗</text>
      </svg>
    ),
    title: 'Free McNuggets®? You\'re welcome',
    desc: 'Download the app and get a free 10 piece McNuggets with your first purchase of $1+.* Every $1 you spend earns 100 points, redeemable for free food.',
    note: '*Offer valid 1x thru the last day of the month for first time app users at participating McDonald\'s. May take up to 48 hours to appear in your deals. Must opt in to Rewards. Excludes tax.',
    cta: 'Get Free McNuggets in the App',
    link: 'https://mcdonalds.smart.link/428e0v98l',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#FFC72C"/>
        <text x="24" y="31" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#1a1a1a">🛵</text>
      </svg>
    ),
    title: 'McDelivery® is where you get food. And free food.',
    desc: 'Every McDelivery order in the app lets you earn MyMcDonald\'s Rewards points—use those to get your free food. And, yup, you can get \'em delivered, too.',
    note: '*At participating McDonald\'s. Must opt into Rewards. McDelivery prices may be higher than at restaurants. Delivery/other fees may apply.',
    cta: 'Earn Points with McDelivery',
    link: 'https://mcdonalds.smart.link/zqva4iad4',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#FFC72C"/>
        <text x="24" y="31" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#1a1a1a">⚡</text>
      </svg>
    ),
    title: 'New: faster favorites, only in the app',
    desc: 'We now prep when you\'re on the way if you choose Curbside, Front Counter—or dine in for Table Service. Just order ahead in the app to save time.',
    note: '*At participating McDonald\'s.',
    cta: 'Order Ahead in the App',
    link: 'https://mcdonalds.smart.link/rtx9fx35p',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" width="48" height="48">
        <circle cx="24" cy="24" r="22" fill="#FFC72C"/>
        <text x="24" y="31" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#1a1a1a">💳</text>
      </svg>
    ),
    title: 'More ways to pay for favorites',
    desc: 'Get favorites fast with Mobile Order & Pay* in the app. Use your preferred debit or credit card, Apple Pay, Google Pay™, PayPal or Venmo.',
    note: '*McDonald\'s app download and registration required. Mobile Order & Pay available at participating McDonald\'s.',
    cta: 'Order in the App',
    link: 'https://mcdonalds.smart.link/yfacs52dm',
  },
];

const DownloadApp = () => {
  return (
    <div className="app">
      <Navbar />

      {/* Hero Banner */}
      <section className="dapp-hero">
        <div className="dapp-hero-content">
          <h1 className="dapp-hero-title">Deliciousness At Your Fingertips</h1>
          <p className="dapp-hero-sub">
            Download the app for exclusive deals and easy ordering.
          </p>
          <p className="dapp-hero-desc">
            With the McDonald's app, you'll get access to exclusive deals. Use the app to order
            ahead and pass the line with Mobile Order &amp; Pay, plus join MyMcDonald's Rewards to
            earn points on every order to redeem for free McDonald's.
          </p>
          {/* App Store Badges */}
          <div className="dapp-badges">
            <a
              href="https://apps.apple.com/us/app/mcdonalds/id922103212"
              target="_blank"
              rel="noreferrer"
              className="dapp-badge"
            >
              <svg viewBox="0 0 135 40" width="135" height="40" className="badge-svg">
                <rect width="135" height="40" rx="7" fill="#000"/>
                <text x="68" y="14" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="Arial">Download on the</text>
                <text x="68" y="28" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold" fontFamily="Arial">App Store</text>
                <text x="16" y="26" textAnchor="middle" fill="#fff" fontSize="18" fontFamily="Arial"></text>
              </svg>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.mcdonalds.app"
              target="_blank"
              rel="noreferrer"
              className="dapp-badge"
            >
              <svg viewBox="0 0 135 40" width="135" height="40" className="badge-svg">
                <rect width="135" height="40" rx="7" fill="#000"/>
                <text x="68" y="14" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="Arial">Get it on</text>
                <text x="68" y="28" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold" fontFamily="Arial">Google Play</text>
                <text x="16" y="26" textAnchor="middle" fill="#fff" fontSize="18" fontFamily="Arial">▶</text>
              </svg>
            </a>
          </div>
        </div>

        {/* App Image mockup */}
        <div className="dapp-phone-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <img src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/publication/1col-publication_McDelivery_Desktop.jpg" alt="McDonald's App" style={{ maxWidth: '100%', height: 'auto', borderRadius: '24px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
        </div>
      </section>

      {/* Features / Promo Sections */}
      <section className="dapp-features container">
        {features.map((f, i) => (
          <div className={`dapp-feature-row ${i % 2 !== 0 ? 'reverse' : ''}`} key={i}>
            <div className="dapp-feature-icon-col">
              <div className="dapp-feature-icon-wrap">
                {f.icon}
              </div>
            </div>
            <div className="dapp-feature-content">
              <h2>{f.title}</h2>
              <p>{f.desc}</p>
              <a href={f.link} target="_blank" rel="noreferrer" className="btn btn-yellow dapp-cta-btn">
                {f.cta}
              </a>
              <p className="dapp-note">{f.note}</p>
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default DownloadApp;
