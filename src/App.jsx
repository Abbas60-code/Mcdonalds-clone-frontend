import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './Components/Navbar';
import PromoCard from './Components/PromoCard';
import Footer from './Components/Footer';
import DeliveryOrder from './Pages/DeliveryOrder';
import PickupOrder from './Pages/PickupOrder';
import DownloadApp from './Pages/DownloadApp';
import Rewards from './Pages/Rewards';
import Deals from './Pages/Deals';
import AboutFood from './Pages/AboutFood';
import GiftCards from './Pages/GiftCards';
import EmailSignup from './Pages/EmailSignup';
import RestaurantLocator from './Pages/RestaurantLocator';
import SearchPage from './Pages/SearchPage';
import FullMenu from './Pages/FullMenu';
import MenuCategory from './Pages/MenuCategory';

function Home() {
  const navigate = useNavigate();

  const promos = [
    {
      title: "New ways to save with McValue®*",
      description: "Make up and choose savings with McValue and the new breakfast $3 Meal Deal. Pick from a Sausage McMuffin® or Sausage Biscuit, get Hash Browns and a small Premium Roast Coffee. Plus, the Meal Deals you love are sticking around on the menu. Want even more choice and savings? Try the new Under $4 Menu today. Just a few dollars, lots of choices.",
      buttonText: "Start Your Order",
      imageSrc: "/home_page/1PUB-McValue-Deals-Page_1-column-desktop.avif"
    },
    {
      title: "HUNTRIX vs Saga Boys: Pick a meal to pick a side",
      description: "The K-Pop Demon Hunters battle has made its way to McDonald's with The HUNTRIX Meal (pieces The Ruby Boys Breakfast Meal). This epic event features 10-piece Chicken McNuggets® – plus a Spicy Baja Medium Fries and a soda pop, new sweet chili WcDon Sauce, & cajun Demon Sauce. Download the App today to choose your side and unlock the exclusive meal.",
      buttonText: "Start Your Order",
      imageSrc: "/home_page/Mccnuggets_COM_1PUB_Meal_1-column-desktop.avif"
    },
    {
      title: "Free Snack Wrap®? Say less.",
      description: "New here? Start with a free Ranch or Spicy Snack Wrap on your first purchase of $1+ when you download the app.* Every $1 you spend earns 100 points, redeemable for free food and more, so keep earning.",
      buttonText: "Get a Free Snack Wrap in the app",
      imageSrc: "/home_page/SnackWrap_COM_1Pub_r1_1-column-desktop.avif"
    },
    {
      title: "Big burger debut: BIG ARCH™",
      description: "Meet the BIG ARCH. Stacked with two quarter-pound* beef patties, three slices of melty white cheddar cheese,** crispy and slivered onions, zesty pickles and the new tangy, creamy BIG ARCH Sauce on a new sesame & poppy seed bun. Yeah, it's the most McDonald's McDonald's burger yet.",
      buttonText: "Get the BIG ARCH",
      imageSrc: "/home_page/BigArch_1PUB%20IMAGE_2336x1040_1-column-desktop.avif"
    },
    {
      title: "Get your McD's anywhere you want",
      description: "Searching for a way to have McDonald's brought to you without downloading an app? Order with McDonald's Delivery, a quick and easy way to enjoy all of your favorites wherever you are. If you want to earn points for your order, place your order in the app.*",
      buttonText: "Order Delivery",
      imageSrc: "/home_page/1PUB_DigitalExperience_McDelivery_1-column-desktop.avif"
    },
    {
      title: "Snack Wrap® is here to stay",
      description: "After all of this time, you probably still can't believe it is true. Choose between a Ranch Snack Wrap and Spicy Snack Wrap, or double up and enjoy one of each. Waiting has a way of working up an appetite. P.S. It's all thanks to you, sorry it took so long.",
      buttonText: "Order in the App",
      imageSrc: "/home_page/1PUB_Storefront_2336x1040_1-column-desktop.avif"
    },
    {
      title: "Breakfast comes first. Don't forget it.",
      description: "You don't wake up dreaming of fries, but you do dream of a McGriddles®, McMuffin®, Biscuit or Hash Browns. It's time to put hash back in the plan — order breakfast when you can in the app for pickup or McDelivery.*",
      buttonText: "Order in the App",
      imageSrc: "/home_page/1PUB_Breakfast_2336x1040_1-column-desktop.avif"
    },
    {
      title: "McDelivery is where you get food. And free food.",
      description: "Every McDelivery order in the app lets you earn MyMcDonald's Rewards points—use those to get your free food. And, yup, you can get 'em delivered, too. Imagine: McD's you didn't pay for brought right to you. Check out how easy ordering delivery is in the app.*",
      buttonText: "Earn Points with McDelivery",
      imageSrc: "/home_page/1PUB_ROA_2336x1040_1-column-desktop.avif"
    }
  ];

  return (
    <div className="app">
      <Navbar />
      <main className="container" style={{ paddingTop: '40px' }}>
        {promos.map((promo, index) => (
          <PromoCard
            key={index}
            title={promo.title}
            description={promo.description}
            buttonText={promo.buttonText}
            imageSrc={promo.imageSrc}
            onButtonClick={() => navigate('/order')}
          />
        ))}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/order" element={<DeliveryOrder />} />
      <Route path="/pickup" element={<PickupOrder />} />
      <Route path="/download-app" element={<DownloadApp />} />
      <Route path="/rewards" element={<Rewards />} />
      <Route path="/deals" element={<Deals />} />
      <Route path="/about-food" element={<AboutFood />} />
      <Route path="/gift-cards" element={<GiftCards />} />
      <Route path="/email-signup" element={<EmailSignup />} />
      <Route path="/restaurant-locator" element={<RestaurantLocator />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/full-menu" element={<FullMenu />} />
      <Route path="/full-menu/:categoryId" element={<MenuCategory />} />
    </Routes>
  );
}

export default App;
