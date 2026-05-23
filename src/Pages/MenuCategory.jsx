import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './MenuCategory.css';

const categoryData = {
  'big-arch': {
    name: 'The BIG ARCH™',
    description: 'Meet the BIG ARCH. Stacked with two quarter-pound beef patties, three slices of white cheddar, crispy onions, pickles, and BIG ARCH Sauce.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_BigArch_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'The BIG ARCH™', cal: '1030 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202410_13491_BigArch_832x472:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'The BIG ARCH™ Meal', cal: '1240 - 1480 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202410_13493_BigArch_EVM_832x472:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'extra-value-meals': {
    name: 'Extra Value Meals',
    description: 'Our Extra Value Meals bring your favorites together. Enjoy a sandwich, fries, and a beverage.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_EVM_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Big Mac® Meal', cal: '1080 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/h-mcdonalds-Big-Mac-Extra-Value-Meals:1-4-product-tile-desktop?resmode=sharp2' },
      { name: '10 Piece Chicken McNuggets® Meal', cal: '950 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/h-mcdonalds-10-piece-Chicken-McNuggets-Meal:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Quarter Pounder®* with Cheese Meal', cal: '1190 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/h-mcdonalds-Quarter-Pounder-with-Cheese-Extra-Value-Meals:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'mcvalue': {
    name: 'McValue®',
    description: 'Get more for less with McValue®. Find great deals on your favorite McDonald\'s items.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_McValue_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'McDouble®', cal: '400 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McDouble-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'McChicken®', cal: '400 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McChicken-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Small French Fries', cal: '230 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-fries-small:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'breakfast': {
    name: 'Breakfast',
    description: 'Start your day right with a delicious McDonald\'s breakfast.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Breakfast_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Egg McMuffin®', cal: '310 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Egg-McMuffin-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Sausage McMuffin® with Egg', cal: '480 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Sausage-McMuffin-with-Egg:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Hash Browns', cal: '140 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Hash-Browns-1:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'burgers': {
    name: 'Burgers',
    description: 'Juicy, delicious burgers made with 100% beef.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Burgers_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Big Mac®', cal: '590 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Big-Mac-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Quarter Pounder®* with Cheese', cal: '520 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Quarter-Pounder-with-Cheese-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Cheeseburger', cal: '300 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Cheeseburger-1:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'chicken-and-fish-sandwiches': {
    name: 'Chicken & Fish Sandwiches',
    description: 'Crispy chicken and flaky fish sandwiches.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_ChickenFish_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'McCrispy™', cal: '470 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-crispy-chicken-sandwich:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Filet-O-Fish®', cal: '390 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Filet-O-Fish-1:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'mcnuggets-and-mccrispy-strips': {
    name: 'McNuggets® & McCrispy® Strips',
    description: 'The chicken you love, perfectly portioned and ready to dip.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_McNuggets_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: '10 Piece Chicken McNuggets®', cal: '410 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Chicken-McNuggets-10pc-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'McCrispy® Strips', cal: '450 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202408_3203_3pc_McCrispyStrips_832x472:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'snack-wrap': {
    name: 'Snack Wrap®',
    description: 'A perfect snack for any time of the day.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_SnackWrap_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Ranch Snack Wrap®', cal: '320 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202410_13498_RanchSnackWrap_832x472:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Spicy Snack Wrap®', cal: '330 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/DC_202410_13499_SpicySnackWrap_832x472:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'fries-sides': {
    name: 'Fries & Sides',
    description: 'World Famous Fries® and other great sides.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Fries_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Medium French Fries', cal: '320 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-fries-medium:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Apple Slices', cal: '15 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Apple-Slices-1:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'happy-meal': {
    name: 'Happy Meal®',
    description: 'A happy meal for the little ones.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_HappyMeal_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Hamburger Happy Meal®', cal: '475 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/h-mcdonalds-Hamburger-Happy-Meal:1-4-product-tile-desktop?resmode=sharp2' },
      { name: '6 Piece Chicken McNuggets® Happy Meal®', cal: '475 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/h-mcdonalds-6-piece-Chicken-McNuggets-Happy-Meal:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'sweets-treats': {
    name: 'Sweets & Treats',
    description: 'Sweet treats and shakes to complete your meal.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Desserts_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'McFlurry® with OREO® Cookies', cal: '510 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-McFlurry-with-OREO-Cookies-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Baked Apple Pie', cal: '230 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Baked-Apple-Pie-1:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'mccafe-coffees': {
    name: 'McCafé® Coffees',
    description: 'Premium roast coffee and espresso drinks.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_McCafe_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Premium Roast Coffee', cal: '5 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Premium-Roast-Coffee-Medium-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Caramel Macchiato', cal: '260 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-caramel-macchiato-1:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'drinks': {
    name: 'Beverages',
    description: 'Refreshing cold beverages.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Beverages_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Coca-Cola®', cal: '210 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Coca-Cola-Classic-Medium-1:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Sprite®', cal: '200 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Sprite-Medium:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  },
  'sauces-and-condiments': {
    name: 'Sauces & Condiments',
    description: 'Dips and sauces for extra flavor.',
    image: 'https://s7d1.scene7.com/is/image/mcdonalds/Header_Sauces_832x472:category-header-desktop?resmode=sharp2',
    items: [
      { name: 'Tangy BBQ', cal: '45 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Tangy-BBQ-Sauce:1-4-product-tile-desktop?resmode=sharp2' },
      { name: 'Sweet \'N Sour', cal: '50 Cal.', img: 'https://s7d1.scene7.com/is/image/mcdonalds/t-mcdonalds-Sweet-N-Sour-Sauce:1-4-product-tile-desktop?resmode=sharp2' }
    ]
  }
};

const MenuCategory = () => {
  const { categoryId } = useParams();
  const category = categoryData[categoryId];

  if (!category) {
    return (
      <div className="app">
        <Navbar />
        <main className="container not-found">
          <h2>Category not found</h2>
          <Link to="/full-menu" className="btn btn-yellow">Back to Full Menu</Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />

      <div className="category-hero" style={{ backgroundImage: `url(${category.image})` }}>
        <div className="category-hero-overlay"></div>
        <div className="category-hero-content container">
          <h1>{category.name}</h1>
        </div>
      </div>

      <main className="category-content container">
        <p className="category-description">{category.description}</p>

        <div className="category-items-grid">
          {category.items.map((item, i) => (
            <div className="item-card" key={i}>
              <div className="item-img-wrap">
                <img src={item.img} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <p className="item-cal">{item.cal}</p>
              <button className="btn btn-yellow btn-small item-add-btn">Add to Order</button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default MenuCategory;
