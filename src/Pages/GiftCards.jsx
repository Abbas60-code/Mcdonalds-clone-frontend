import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './GiftCards.css';

const giftSections = [
  {
    title: 'The perfect gift for... everything',
    desc: 'From holidays and thank yous, to "just because" gifting and birthdays. Shop online for the latest Arch Card designs. For orders of 25 or more, buy in bulk.*',
    note: '*Subject to full terms and conditions at Arch Card Terms & Conditions. Subject to availability.',
    btnText: 'Buy an Arch Card',
    btnLink: 'https://mcdonalds.thegiftcardshop.com/',
    emoji: '🎁'
  },
  {
    title: 'Business gifting: corporate & bulk orders',
    desc: 'Motivate, appreciate, celebrate, reward, recognize—Arch Cards can be used at over 13,000 participating locations in the U.S. to enjoy fan favorites from the burger menu, breakfast menu, the McCafé® coffee menu and a wide selection of refreshing drinks.',
    btnText: 'Buy in Bulk',
    btnLink: 'https://storefront.wgiftcard.com/responsive/account_manager/register/mcdonalds',
    emoji: '🏢'
  },
  {
    title: 'Check your Arch Card balance',
    desc: 'Already have an Arch Card? It\'s easy to check your McDonald\'s gift card balance and review transactions.',
    btnText: 'Check Your Balance',
    btnLink: 'https://merchant.wgiftcard.com/rbc/mcdonalds',
    emoji: '💳'
  },
  {
    title: 'Reload your card',
    desc: 'Reload your Arch Card or set up automatic reloading online.',
    btnText: 'Reload Your Card',
    btnLink: 'https://mcdonalds.prepaidaccess.com/consumer',
    emoji: '🔄'
  }
];

const GiftCards = () => {
  return (
    <div className="app">
      <Navbar />

      {/* Hero */}
      <section className="gift-hero">
        <div className="gift-hero-inner container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/publication/1col-publication_McValue_Desktop_GMA_Feb2025.jpg" alt="McDonald's Gift Cards" style={{ width: '100%', maxWidth: '800px', borderRadius: '16px', marginBottom: '30px' }} />
          <h1>McDonald's Gift Cards: Arch Card®</h1>
          <p>Get or give an Arch Card® for the holidays or birthdays this year! Learn how to use your McDonald's gift card, check your gift card balance and more.</p>
        </div>
      </section>

      {/* Main Sections */}
      <section className="gift-sections container">
        <div className="gift-grid">
          {giftSections.map((sec, i) => (
            <div className="gift-card" key={i}>
              <div className="gift-emoji">{sec.emoji}</div>
              <h2>{sec.title}</h2>
              <p>{sec.desc}</p>
              {sec.note && <p className="gift-note">{sec.note}</p>}
              <a href={sec.btnLink} target="_blank" rel="noreferrer" className="btn btn-yellow gift-btn">
                {sec.btnText}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Text Info */}
      <section className="gift-info container">
        <div className="info-block">
          <h3>Replacing lost, stolen or damaged Arch Cards</h3>
          <p>Be sure to keep your activation and reload receipts—you will need them to replace a lost or stolen card.</p>
          <p>Submit a request for replacement of a lost, stolen or damaged card via the Contact Us Form. Cards will only be replaced upon submission of acceptable supporting documents which may include activation receipt, purchase receipt, account summary, online purchase electronic receipt and/or a picture of your damaged card. For properly submitted claims, a new card will be issued for the remaining balance at the time of deactivation.</p>
          <p>If your request qualifies, please allow 4-6 weeks for delivery of replacement Arch Cards.</p>
          <a href="http://www.mcdonalds.com/us/en-us/feedback.html" target="_blank" rel="noreferrer" className="text-link">Contact Us →</a>
        </div>

        <div className="info-block legal-block">
          <p className="legal-text">
            McDonald's gift card ("Card") can be loaded with a dollar value and used to purchase goods and services at participating McDonald's restaurants in the US. The Card may not be used to purchase other Cards and is not redeemable for cash except as required by law. This Card is issued by, and represents a legal obligation solely of, P2W Inc., NFP. Unless P2W has consented in writing, Cards may not be resold, exchanged, or transferred for value. The Card balance never expires, nor are any fees charged in connection with its use or non-use. To check your Card balance, visit the Check Your Gift Card Balance webpage or call 1-877-458-2200. The remaining balance on lost or stolen Cards will be replaced only if proof of purchase is provided.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GiftCards;
