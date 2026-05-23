import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './EmailSignup.css';

const EmailSignup = () => {
  const [email, setEmail] = useState('');
  const [zipcode, setZipcode] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, zipcode }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
        setZipcode('');
      } else {
        // Laravel validation errors
        const firstError = data.errors
          ? Object.values(data.errors)[0][0]
          : data.message || 'Something went wrong. Please try again.';
        setError(firstError);
      }
    } catch (err) {
      setError('Could not connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Navbar />

      <section className="email-signup-section container">

        <div className="email-signup-card">
          <h1>McDonald's Email Signup</h1>
          <p className="email-subtitle">Get the latest McDonald's news, promotions, and deals delivered right to your inbox.</p>

          {submitted ? (
            <div className="success-message">
              <h2>Thanks for subscribing!</h2>
              <p>Be sure to check your inbox to learn about exclusive deals and promotions from McDonald's.</p>
            </div>
          ) : (
            <form className="email-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="zipcode">Zip Code *</label>
                <input
                  type="text"
                  id="zipcode"
                  value={zipcode}
                  onChange={(e) => setZipcode(e.target.value)}
                  placeholder="Enter your zip code"
                  required
                />
              </div>

              <div className="form-checkbox">
                <input type="checkbox" id="terms" required />
                <label htmlFor="terms">
                  I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>. I am 13 years of age or older.
                </label>
              </div>

              {error && (
                <p style={{ color: '#e63946', fontSize: '14px', marginTop: '8px' }}>{error}</p>
              )}

              <button type="submit" className="btn btn-yellow email-submit-btn" disabled={loading}>
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>

            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EmailSignup;
