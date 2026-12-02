
import React from "react";
import "../styles/foodcard.css";

function FoodCard({ food, onAdd, quantity }) {
  return (
    <div className="food-card">
      <div className="food-image-wrap">
        <img
          src={food.image}
          alt={food.name}
          className="food-image"
        />
        <span className="food-tag">{food.tag}</span>
      </div>

      <div className="food-info">
        <div className="food-title-row">
          <h3>{food.name}</h3>
          <span className="food-rating">★ {food.rating}</span>
        </div>

        <p className="food-description">
          {food.description}
        </p>

        <div className="food-bottom">
          <div>
            <span className="food-price">₹{food.price}</span>
            <span className="food-old-price">
              ₹{food.oldPrice}
            </span>
          </div>

          <button
            className={`add-food-btn ${quantity > 0 ? "added" : ""}`}
            onClick={() => onAdd(food)}
          >
            {quantity > 0 ? `ADD MORE (${quantity})` : "ADD +"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
