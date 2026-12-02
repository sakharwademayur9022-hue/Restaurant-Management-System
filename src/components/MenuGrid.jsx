import FoodImage from './FoodImage'

const money = (value) => `₹${value}`

export default function MenuGrid({
  restaurant,
  categories,
  category,
  visibleItems,
  cartQuantities,
  onCategory,
  onAdd,
  onQuantity,
}) {
  return (
    <section className="menu-section">
      <div className="menu-heading">
        <div>
          <p className="eyebrow">Our menu</p>
          <h2>{restaurant.name}</h2>
        </div>
        <span className="delivery">⚡ 25–35 min</span>
      </div>

      <div className="category-tabs" aria-label="Menu categories">
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            className={category === item ? 'active' : ''}
            onClick={() => onCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {visibleItems.length > 0 ? (
        <div className="menu-grid">
          {visibleItems.map((item) => {
            const quantity = cartQuantities[item.id] || 0

            return (
              <article className="dish-card" key={item.id}>
                <div className="dish-image" style={{ '--dish-color': item.color }}>
                  <FoodImage src={item.image} alt={item.name} loading="lazy" />
                  {item.popular && <small>Popular</small>}
                </div>
                <div className="dish-content">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="dish-footer">
                    <strong>{money(item.price)}</strong>
                    {quantity > 0 ? (
                      <div className="quantity menu-quantity" aria-label={`${item.name} quantity`}>
                        <button
                          type="button"
                          onClick={() => onQuantity(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                        >
                          −
                        </button>
                        <span aria-live="polite">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onAdd(item)}
                          aria-label={`Add one ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="add-to-cart-button"
                        onClick={() => onAdd(item)}
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <span aria-hidden="true">+</span>
                        Add
                      </button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="empty-state">
          <span>🍽</span>
          <h3>No dishes found</h3>
          <p>Try another search or category.</p>
        </div>
      )}
    </section>
  )
}
