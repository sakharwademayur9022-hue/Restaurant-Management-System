export default function RestaurantStrip({ restaurants, activeId, onSelect }) {
  return (
    <section className="restaurant-strip" aria-label="Restaurants">
      {restaurants.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`restaurant-card ${item.id === activeId ? 'active' : ''}`}
          onClick={() => onSelect(item.id)}
        >
          <span className="restaurant-icon">{item.icon}</span>
          <span>
            <strong>{item.name}</strong>
            <small>{item.tagline}</small>
          </span>
          <span className="rating">★ {item.rating}</span>
        </button>
      ))}
    </section>
  )
}
