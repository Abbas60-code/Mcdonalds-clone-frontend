import React from 'react';
import './PromoCard.css';

const PromoCard = ({ imageSrc, title, description, buttonText, isReverse, onButtonClick }) => {
  return (
    <div className={`promo-card ${isReverse ? 'reverse' : ''}`}>
      <div className="promo-image">
        {imageSrc ? (
          <img 
            src={imageSrc} 
            alt={title}
            onError={(e) => { e.target.onerror = null; e.target.style.display='none'; e.target.parentNode.classList.add('load-failed'); }}
          />
        ) : (
          <div className="placeholder-image">Image Placeholder</div>
        )}
      </div>
      <div className="promo-content">
        <h2>{title}</h2>
        <p>{description}</p>
        {buttonText && (
          <button className="btn btn-yellow" onClick={onButtonClick}>{buttonText}</button>
        )}
        <p className="disclaimer">*Prices and participation may vary.</p>
      </div>
    </div>
  );
};

export default PromoCard;
