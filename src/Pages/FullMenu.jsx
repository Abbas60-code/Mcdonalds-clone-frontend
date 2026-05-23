import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './FullMenu.css';

const menuCategories = [
  { name: 'The BIG ARCH™', slug: 'big-arch', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_BigArch_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Extra Value Meals', slug: 'extra-value-meals', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_EVM_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'McValue®', slug: 'mcvalue', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_McValue_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Breakfast', slug: 'breakfast', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Breakfast_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Burgers', slug: 'burgers', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Burgers_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Chicken & Fish Sandwiches', slug: 'chicken-and-fish-sandwiches', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_ChickenFish_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'McNuggets® & McCrispy® Strips', slug: 'mcnuggets-and-mccrispy-strips', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_McNuggets_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Snack Wrap®', slug: 'snack-wrap', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_SnackWrap_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Fries & Sides', slug: 'fries-sides', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Fries_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Happy Meal®', slug: 'happy-meal', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_HappyMeal_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Sweets & Treats', slug: 'sweets-treats', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Desserts_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'McCafé® Coffees', slug: 'mccafe-coffees', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_McCafe_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Beverages', slug: 'drinks', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Beverages_832x472:category-header-desktop?resmode=sharp2' },
  { name: 'Sauces & Condiments', slug: 'sauces-and-condiments', image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Sauces_832x472:category-header-desktop?resmode=sharp2' }
];

const FullMenu = () => {
  return (
    <div className="app">
      <Navbar />

      <main className="full-menu-page container">
        <h1 className="menu-title">McDonald's Menu</h1>
        
        <div className="menu-grid">
          {menuCategories.map((category, index) => (
            <Link to={`/full-menu/${category.slug}`} className="menu-category-card" key={index} style={{ textDecoration: 'none' }}>
              <div className="menu-category-img-wrap">
                <img 
                  src={category.image} 
                  alt={category.name} 
                  onError={(e) => { e.target.src = 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Burgers_832x472:category-header-desktop?resmode=sharp2'; }}
                />
              </div>
              <h2 className="menu-category-name">{category.name}</h2>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FullMenu;
