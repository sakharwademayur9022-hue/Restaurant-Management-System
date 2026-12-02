import FoodImage from './FoodImage'

const money = (value) => `₹${value}`

export default function CartPanel({
  open, cart, cartCount, subtotal, deliveryFee, total,
  onClose, onQuantity, onCheckout,
}) {
  return (
    <>
      {open && <button className="overlay" type="button" aria-label="Close cart" onClick={onClose} />}
      <aside className={`cart-panel ${open ? 'open' : ''}`} aria-label="Your cart">
        <div className="cart-header">
          <div>
            <p className="eyebrow">Your order</p>
            <h2>Cart <span>{cartCount}</span></h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close cart">×</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <span>🧺</span>
            <h3>Your cart is empty</h3>
            <p>Add a delicious dish to get started.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span className="cart-thumb" style={{ '--dish-color': item.color }}>
                    {item.image
                      ? <FoodImage src={item.image} alt="" />
                      : item.emoji}
                  </span>
                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <small>{money(item.price)}</small>
                  </div>
                  <div className="quantity">
                    <button type="button" onClick={() => onQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => onQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
              <div><span>Delivery</span><strong>{deliveryFee === 0 ? 'Free' : money(deliveryFee)}</strong></div>
              <div className="total"><span>Total</span><strong>{money(total)}</strong></div>
              <button type="button" onClick={onCheckout}>Proceed to payment · {money(total)}</button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
