import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './AboutFood.css';

const sections = [
  {
    title: 'Commitment to Quality',
    desc: 'We\'re dedicated to improving the way we prepare our quality food and the ingredients that go into it.',
    linkText: 'Learn More About Our Quality',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/our-food-philosophy/commitment-to-quality.html'
  },
  {
    title: 'What\'s in Your Food',
    desc: 'Find out what makes our ingredients special.',
    linkText: 'Learn More About Our Ingredients',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/whats-in-your-food.html'
  },
  {
    title: 'Our Food Philosophy',
    desc: 'We\'re passionate about our food. That\'s why we\'re committed to always evolving what matters to you.',
    linkText: 'Learn More',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/our-food-philosophy.html'
  },
  {
    title: 'Nutrition Calculator',
    desc: 'Our nutrition calculator has the McDonald\'s menu nutrition information you\'re seeking. Learn more about your favorite meals.',
    linkText: 'Learn More',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/nutrition-calculator.html'
  },
  {
    title: 'Our Food Experts',
    desc: 'From our chefs, to our registered dieticians and suppliers, McDonald\'s food experts care deeply about the food you eat.',
    linkText: 'Learn More',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/meet-our-food-experts.html'
  },
  {
    title: 'Fresh Beef',
    desc: 'Our Quarter Pounder® patty is made with 100% fresh beef and cooked right when you order. It\'s hot and deliciously juicy and full of flavor.',
    note: '*Weight before cooking 4 oz. At participating McDonald\'s. Fresh Beef available at most restaurants in contiguous US. Not available in Alaska, Hawaii, and US Territories.',
    linkText: 'Learn More',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/fresh-beef.html'
  },
  {
    title: 'Happy Meal® Nutrition',
    desc: 'When your kids enjoy a meal that\'s delicious and balanced, you\'ll enjoy it too.',
    linkText: 'Learn More',
    link: 'https://www.mcdonalds.com/us/en-us/about-our-food/whats-in-your-food/kids-nutrition.html'
  }
];

const AboutFood = () => {
  return (
    <div className="app">
      <Navbar />

      {/* Hero */}
      <section className="food-hero">
        <div className="food-hero-inner container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src="https://www.mcdonalds.com/content/dam/sites/usa/nfl/publication/1col-publication_BigArch_Desktop.jpg" alt="McDonald's Food" style={{ width: '100%', maxWidth: '800px', borderRadius: '16px', marginBottom: '30px' }} />
          <h1>About Our Food</h1>
          <p>Explore McDonald's food facts, including calorie and dietary info. Learn about nutrition facts and the ingredients used to deliver quality in every meal, including more balanced options for a Happy Meal® and each fresh beef Quarter Pounder®* burger is cooked when you order.</p>
          <p className="food-note">*Weight before cooking 4 oz. At participating McDonald's. Fresh Beef available at most restaurants in contiguous US. Not available in Alaska, Hawaii, and US Territories.</p>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="food-topics container">
        <div className="topics-grid">
          {sections.map((sec, i) => (
            <div className="topic-card" key={i}>
              <h2>{sec.title}</h2>
              <p>{sec.desc}</p>
              {sec.note && <p className="food-note-small">{sec.note}</p>}
              <a href={sec.link} target="_blank" rel="noreferrer" className="topic-link">
                {sec.linkText} <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutFood;
