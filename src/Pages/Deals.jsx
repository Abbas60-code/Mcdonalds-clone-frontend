import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './Deals.css';

const underMenu = {
  breakfast: ['Sausage McMuffin®', 'Sausage Biscuit', 'Sausage Burrito', 'Hash Browns', 'Medium Premium Roast Coffee'],
  lunch: ['McChicken®', 'McDouble®', '4 Piece Chicken McNuggets®', 'Small Fries', 'Medium Soft Drink'],
};

const mealDeals = [
  {
    label: '$4 Breakfast Meal Deal',
    emoji: '🌅',
    color: '#fff8e1',
    accent: '#f9a825',
    items: ['Sausage McMuffin® or Sausage Biscuit', 'Hash Browns', 'Small Premium Roast Coffee'],
  },
  {
    label: 'Lunch & Dinner Meal Deal from $5',
    emoji: '🌮',
    color: '#e8f5e9',
    accent: '#43a047',
    items: ['McDouble or McChicken', '4 Piece Chicken McNuggets', 'Small Fries', 'Small Coca-Cola®'],
  },
];

const Deals = () => {
  return (
    <div className="app">
      <Navbar />

      {/* Hero */}
      <section className="deals-hero">
        <div className="deals-hero-inner container">
          <h1>McValue® & Deals</h1>
          <p>Get more than you expect (and for less) with meal deals, all-day deals, and stuff-you-can't-stop-thinking-about deals with McValue.</p>
          <a href="https://mcdonalds.smart.link/16fyk6z46" target="_blank" rel="noreferrer" className="btn btn-yellow deals-hero-btn">
            Order in the App
          </a>
        </div>
      </section>

      {/* Free McNuggets */}
      <section className="deals-feature container">
        <div className="deals-feature-card accent-red" style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          <div className="deals-feature-image" style={{ flexShrink: 0 }}>
            <img src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/publication/1col-publication_McNuggets_FreeNuggets_Desktop_Jan2025.jpg" alt="Free McNuggets" style={{ width: '100%', maxWidth: '300px', borderRadius: '16px' }} />
          </div>
          <div className="deals-feature-content">
            <h2>Free McNuggets®? You're welcome</h2>
            <p>Download the app and get a free 10 piece McNuggets with your first purchase of $1+.* Every $1 you spend earns 100 points, redeemable for free food.</p>
            <p className="deals-note">*Offer valid 1x thru the last day of the month for first time app users at participating McDonald's.</p>
            <a href="https://mcdonalds.smart.link/sjjaey0do" target="_blank" rel="noreferrer" className="btn btn-yellow">Get Free McNuggets in the App</a>
          </div>
        </div>
      </section>

      {/* 4 Ways to Save */}
      <section className="deals-ways container">
        <h2>Wanna save $$? Do it with McValue</h2>
        <p className="deals-ways-sub">Check out the four ways to save.*</p>
        <div className="deals-ways-grid">
          {[
            { num: '1', title: 'The Under $3 Menu', desc: 'Everyday staples for under $3. Your wallet will thank you.', emoji: '💸' },
            { num: '2', title: '$4 Breakfast Meal Deals', desc: 'Rise and save with a complete breakfast for just $4.', emoji: '🌅' },
            { num: '3', title: 'Lunch & Dinner Meal Deals from $5', desc: 'Hearty combos starting at just $5 for lunch or dinner.', emoji: '🍽️' },
            { num: '4', title: 'App Exclusive Deals', desc: 'Download the app for deals you won\'t find anywhere else.', emoji: '📱' },
          ].map((w) => (
            <div className="deals-way-card" key={w.num}>
              <div className="deals-way-emoji">{w.emoji}</div>
              <div className="deals-way-num">{w.num}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
        <p className="deals-note center">*Prices and participation may vary. Excludes McDelivery. Must opt in to Rewards for app deals.</p>
      </section>

      {/* Under $3 Menu */}
      <section className="deals-under3">
        <div className="container">
          <h2>The Under $3 Menu: lots of choices</h2>
          <div className="under3-grid">
            <div className="under3-col">
              <h3>🌅 Breakfast</h3>
              <ul>
                {underMenu.breakfast.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="under3-col">
              <h3>☀️ Lunch & Dinner</h3>
              <ul>
                {underMenu.lunch.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <a href="https://mcdonalds.smart.link/16fyk6z46" target="_blank" rel="noreferrer" className="btn btn-yellow">Order in the App</a>
        </div>
      </section>

      {/* Meal Deals */}
      <section className="deals-meal-deals container">
        <h2>Meal Deals</h2>
        <div className="meal-deals-grid">
          {mealDeals.map((deal) => (
            <div className="meal-deal-card" key={deal.label} style={{ background: deal.color, borderColor: deal.accent }}>
              <div className="meal-deal-emoji">{deal.emoji}</div>
              <h3 style={{ color: deal.accent }}>{deal.label}</h3>
              <ul>
                {deal.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a href="https://mcdonalds.smart.link/16fyk6z46" target="_blank" rel="noreferrer" className="btn btn-yellow meal-deal-btn">Order in the App</a>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Deals;
