import React from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import './OrderModal.css';

const OrderModal = ({ onClose }) => {
  const navigate = useNavigate();

  const handlePickup = () => {
    onClose();
    navigate('/pickup');
  };

  const handleDelivery = () => {
    onClose();
    navigate('/order');
  };

  const modalContent = (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Heading */}
        <h2 className="modal-heading">
          However you want to order, make sure it's easy
        </h2>

        {/* Subheading */}
        <p className="modal-subheading">Enjoy McDonald's on your terms</p>

        {/* Order Pickup Card */}
        <button className="order-option-card" onClick={handlePickup}>
          <div className="order-option-info">
            <strong>Order Pickup</strong>
            <p>Scan the code, download the McD's app &amp; start earning points.*</p>
          </div>
          <div className="order-option-right">
            <div className="mcd-icon-wrap">
              <img
                src="/logo.jpg"
                alt="McDonald's"
                width="34"
                height="34"
              />
            </div>
            <span className="arrow-icon">›</span>
          </div>
        </button>

        {/* Order Delivery Card */}
        <button className="order-option-card" onClick={handleDelivery}>
          <div className="order-option-info">
            <strong>Order Delivery</strong>
            <p>Order delivery to get your go-tos quick &amp; easy with no download required.*</p>
          </div>
          <div className="order-option-right">
            <div className="delivery-icon-wrap">
              {/* Delivery bag SVG */}
              <svg viewBox="0 0 60 60" width="46" height="46">
                <rect x="12" y="20" width="36" height="30" rx="4" fill="#c8860a"/>
                <rect x="16" y="24" width="28" height="22" rx="2" fill="#e8a020"/>
                <path d="M22 20 Q22 12 30 12 Q38 12 38 20" fill="none" stroke="#c8860a" strokeWidth="3"/>
                <rect x="18" y="32" width="24" height="3" rx="1.5" fill="#fff" opacity="0.6"/>
                <rect x="18" y="38" width="16" height="3" rx="1.5" fill="#fff" opacity="0.4"/>
              </svg>
            </div>
            <span className="arrow-icon">›</span>
          </div>
        </button>

        {/* Disclaimer */}
        <p className="modal-disclaimer">
          *Must opt-in to Rewards to receive points on eligible purchases in the app. You will not
          earn points when ordering delivery through this website. To earn points on your delivery
          order, order McDelivery in the McDonald's app. Prices for delivery may be higher than at
          restaurants. Delivery/other fees may apply.
        </p>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default OrderModal;
