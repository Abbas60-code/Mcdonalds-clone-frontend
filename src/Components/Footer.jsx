import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-links">
          <div className="footer-column">
            <h3>About Us</h3>
            <ul>
              <li><a href="#">About Us Overview</a></li>
              <li><a href="#">Leadership Team</a></li>
              <li><a href="#">Values In Action</a></li>
              <li><a href="#">Franchise Info</a></li>
              <li><a href="#">Recalls & Alerts</a></li>
              <li><a href="#">Real Estate</a></li>
              <li><a href="#">Accessibility</a></li>
              <li><a href="#">Investor Relations</a></li>
              <li><a href="#">News & Notifications</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li><a href="#">Services Overview</a></li>
              <li><a href="#">Delivery Options</a></li>
              <li><a href="#">Wi-Fi</a></li>
              <li><a href="#">PlayPlaces & Parties</a></li>
              <li><a href="#">Mobile Order & Pay</a></li>
              <li><a href="#">Trending Now</a></li>
              <li><a href="#">McDonald's Merchandise</a></li>
              <li><a href="#">Family Fun Hub</a></li>
              <li><a href="#">MyMcDonald's Rewards</a></li>
              <li><a href="#">McCafé</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Community</h3>
            <ul>
              <li><a href="#">Community Overview</a></li>
              <li><a href="#">HACER® Scholarships for Hispanic Students</a></li>
              <li><a href="#">Ronald McDonald House Charities®</a></li>
              <li><a href="#">McDonald's Asian Pacific American</a></li>
              <li><a href="#">McDonald's International</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul>
              <li><a href="#">Contact Us Overview</a></li>
              <li><a href="#">Gift Card FAQs</a></li>
              <li><a href="#">Donations</a></li>
              <li><a href="#">Employment</a></li>
              <li><a href="#">Customer Feedback</a></li>
              <li><a href="#">Frequently Asked Questions</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="social-app-links">
            <div className="social-icons">
              <a href="#" className="icon">f</a>
              <a href="#" className="icon">t</a>
              <a href="#" className="icon">y</a>
              <a href="#" className="icon">i</a>
              <a href="#" className="icon">t</a>
              <a href="#" className="icon">s</a>
            </div>
            <div className="app-links">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" width="120" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" width="120" />
            </div>
          </div>
          
          <div className="legal-links">
            <ul>
              <li><a href="#">Privacy (Updated)</a></li>
              <li><a href="#">California Privacy Notice</a></li>
              <li><a href="#">Consumer Health Data</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Accessibility</a></li>
              <li><a href="#">Do Not Sell or Share My Personal Information</a></li>
              <li><a href="#">Cookie Settings</a></li>
            </ul>
            <div className="copyright">
              <img src="/logo.jpg" alt="McDonald's Logo" width="20" style={{marginRight: '10px'}}/>
              © 2017 - 2024 McDonald's. All Rights Reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
