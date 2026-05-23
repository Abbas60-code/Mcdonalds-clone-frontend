import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './Rewards.css';

const tiers = [
  {
    points: '1,500',
    color: '#e8f5e9',
    accent: '#43a047',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McChicken-1:1-4-product-tile-desktop?resmode=sharp2',
    items: ['McChicken®', 'Hash Browns', 'Cheeseburger', 'Apple Pie', 'Small Premium Roast Coffee', 'Sausage Biscuit', 'Vanilla Cone'],
  },
  {
    points: '3,000',
    color: '#e3f2fd',
    accent: '#1e88e5',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-fries-medium:1-4-product-tile-desktop?resmode=sharp2',
    items: ['Medium Fries', 'Sausage Burrito', '6 Piece Chicken McNuggets®', 'Large Iced Coffee', 'Sausage McGriddles®'],
  },
  {
    points: '4,500',
    color: '#fff8e1',
    accent: '#f9a825',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Filet-O-Fish-1:1-4-product-tile-desktop?resmode=sharp2',
    items: ['Large Fries', 'Large Frappé', 'Filet-O-Fish®', 'Sausage McMuffin® with Egg', 'Hotcakes'],
  },
  {
    points: '6,000',
    color: '#fce4ec',
    accent: '#e53935',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Big-Mac-1:1-4-product-tile-desktop?resmode=sharp2',
    items: ['Big Mac®', 'Quarter Pounder® with Cheese', 'Happy Meal®', 'Bacon, Egg & Cheese Biscuit', '10 Piece Chicken McNuggets®', 'McFlurry®'],
  },
];

const faqs = [
  {
    q: 'What do I have to do to earn points?',
    a: 'Earning rewards points is very easy — simply download our app and agree to participate in MyMcDonald\'s Rewards. Present the 4-digit code before ordering, or get points automatically when you order in the app.',
  },
  {
    q: 'How much are points worth?',
    a: 'For every dollar you spend on eligible products, you will receive 100 points. You can start redeeming your MyMcDonald\'s Rewards when you have 1,500 points.',
  },
  {
    q: 'Do my points expire?',
    a: 'Your points will expire on the first day of the month after the sixth month from the day your points were earned. Plenty of time to save up for your favorite!',
  },
  {
    q: 'Can I get more than one reward at a time?',
    a: 'At this time, you are limited to redeeming one reward per order.',
  },
  {
    q: 'Can I share my points?',
    a: 'Your MyMcDonald\'s Rewards points are yours alone. Once you have your food, it\'s up to you whether you want to share!',
  },
];

const Rewards = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="app">
      <Navbar />

      {/* Hero */}
      <section className="rewards-hero">
        <div className="rewards-hero-inner">
          <div className="rewards-hero-text">
            <div className="rewards-badge">MyMcDonald's® Rewards</div>
            <h1>Earn points. Get free food.</h1>
            <p>
              Download the app and join MyMcDonald's Rewards to earn bonus points on your
              McDonald's orders — then, start getting fave after fave for free.*
            </p>
            <p className="rewards-note">*At participating McDonald's. Must opt in to Rewards.</p>
            <div className="rewards-hero-btns">
              <a href="https://mcdonalds.smart.link/2xrff1cn3" target="_blank" rel="noreferrer" className="btn btn-yellow rewards-cta">
                Get Free McNuggets in the App
              </a>
            </div>
          </div>
          {/* Points graphic */}
          <div className="rewards-hero-graphic">
            <div className="points-circle">
              <span className="points-num">100</span>
              <span className="points-label">pts per $1</span>
            </div>
            <div className="points-arrow">↓</div>
            <div className="points-tiers-mini">
              {['1,500', '3,000', '4,500', '6,000'].map((p, i) => (
                <div key={i} className="mini-tier">
                  <span className="mini-tier-pts">{p} pts</span>
                  <span className="mini-tier-arrow">→ Free food 🎉</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="rewards-how container">
        <h2>How to earn points and redeem faves</h2>
        <p className="rewards-how-sub">Order like a pro — all it takes is one code or one scan to earn points, pay, and redeem your favorites.</p>
        <div className="rewards-steps">
          {[
            { num: '1', title: 'Easily earn points', desc: 'Select the "Earn Points" tab in the McDonald\'s app. Access the 4-digit Drive Thru Code or scan code at the counter or kiosk. When you place your order in the app, you\'ll automatically earn your points.' },
            { num: '2', title: 'Pay & earn all in one step', desc: 'Link your card details to the app so you can conveniently pay and earn points at the same time — including an extra 1,500 Bonus Points on your first payment using your linked card.' },
            { num: '3', title: 'Redeem free McDonald\'s', desc: 'Go to the Rewards & Deals tab. Select the menu item you want to redeem. Choose "Use at Restaurant" to get the Drive Thru code, or scan in-restaurant to reveal the code.' },
          ].map((step) => (
            <div className="rewards-step-card" key={step.num}>
              <div className="rewards-step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section className="rewards-tiers">
        <div className="container">
          <h2>Redeem your points for free favorites</h2>
          <p className="rewards-how-sub">The more points you earn, the bigger the reward.</p>
          <div className="tiers-grid">
            {tiers.map((tier) => (
              <div className="tier-card" key={tier.points} style={{ background: tier.color, borderColor: tier.accent }}>
                <img src={tier.image} alt={`${tier.points} points`} className="tier-image" style={{ width: '100%', maxWidth: '120px', display: 'block', margin: '0 auto 20px' }} />
                <div className="tier-points" style={{ color: tier.accent }}>{tier.points} pts</div>
                <ul className="tier-items">
                  {tier.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="rewards-faq container">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <div className="faq-item" key={i}>
              <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {faq.q}
                <span className="faq-chevron">{openFaq === i ? '▲' : '▼'}</span>
              </button>
              {openFaq === i && <p className="faq-a">{faq.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Rewards;
