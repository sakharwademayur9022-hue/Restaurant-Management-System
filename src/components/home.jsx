
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import FoodCard from "./foodcard";
import "../styles/home.css";

const foodItems = [
  {
    id: 1, name: "Classic Veg Burger", category: "Burgers",
    price: 129, oldPrice: 169, rating: 4.5, tag: "BESTSELLER",
    description: "Crispy vegetable patty with fresh lettuce.",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700"
  },
  {
    id: 2, name: "Cheese Burger", category: "Burgers",
    price: 159, oldPrice: 199, rating: 4.7, tag: "POPULAR",
    description: "Loaded cheese, fresh vegetables and sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
  },
  {
    id: 3, name: "Margherita Pizza", category: "Pizza",
    price: 199, oldPrice: 249, rating: 4.6, tag: "CLASSIC",
    description: "Mozzarella cheese with fresh basil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=700"
  },
  {
    id: 4, name: "Farmhouse Pizza", category: "Pizza",
    price: 279, oldPrice: 329, rating: 4.8, tag: "CHEF'S PICK",
    description: "Loaded with capsicum, onion and mushrooms.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
  },
  {
    id: 5, name: "Paneer Tikka", category: "Indian",
    price: 219, oldPrice: 269, rating: 4.6, tag: "POPULAR",
    description: "Smoky paneer cubes with Indian spices.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700"
  },
  {
    id: 6, name: "Veg Biryani", category: "Indian",
    price: 189, oldPrice: 229, rating: 4.5, tag: "FAVOURITE",
    description: "Aromatic basmati rice and rich spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700"
  },
  {
    id: 7, name: "Masala Dosa", category: "Indian",
    price: 99, oldPrice: 129, rating: 4.4, tag: "VALUE",
    description: "Golden crisp dosa with potato masala.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700"
  },
  {
    id: 8, name: "Chole Bhature", category: "Indian",
    price: 149, oldPrice: 179, rating: 4.6, tag: "POPULAR",
    description: "Fluffy bhature served with spicy chole.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=700"
  },
  {
    id: 9, name: "White Sauce Pasta", category: "Pasta",
    price: 179, oldPrice: 219, rating: 4.5, tag: "CREAMY",
    description: "Creamy pasta with herbs and vegetables.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
  },
  {
    id: 10, name: "Red Sauce Pasta", category: "Pasta",
    price: 169, oldPrice: 209, rating: 4.4, tag: "ITALIAN",
    description: "Pasta tossed in a rich tomato sauce.",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=700"
  },
  {
    id: 11, name: "French Fries", category: "Snacks",
    price: 89, oldPrice: 119, rating: 4.3, tag: "QUICK BITE",
    description: "Crispy golden fries with seasoning.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700"
  },
  {
    id: 12, name: "Veg Sandwich", category: "Snacks",
    price: 109, oldPrice: 139, rating: 4.4, tag: "FRESH",
    description: "Grilled sandwich with fresh vegetables.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700"
  },
  {
    id: 13, name: "Veg Momos", category: "Snacks",
    price: 119, oldPrice: 149, rating: 4.5, tag: "HOT",
    description: "Steamed dumplings with spicy chutney.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700"
  },
  {
    id: 14, name: "Spring Rolls", category: "Snacks",
    price: 129, oldPrice: 159, rating: 4.3, tag: "CRUNCHY",
    description: "Crispy rolls stuffed with vegetables.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
  },
  {
    id: 15, name: "Chocolate Brownie", category: "Desserts",
    price: 99, oldPrice: 129, rating: 4.8, tag: "SWEET",
    description: "Rich chocolate brownie, soft in the centre.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700"
  },
  {
    id: 16, name: "Chocolate Cake", category: "Desserts",
    price: 149, oldPrice: 189, rating: 4.7, tag: "POPULAR",
    description: "Moist chocolate cake with creamy layers.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
  },
  {
    id: 17, name: "Gulab Jamun", category: "Desserts",
    price: 79, oldPrice: 99, rating: 4.6, tag: "INDIAN SWEET",
    description: "Soft sweet dumplings in sugar syrup.",
    image: "https://images.unsplash.com/photo-1666190092159-5e7d7d5e3a2b?w=700"
  },
  {
    id: 18, name: "Mango Milkshake", category: "Drinks",
    price: 99, oldPrice: 129, rating: 4.5, tag: "CHILLED",
    description: "Refreshing mango shake with creamy milk.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
  },
  {
    id: 19, name: "Cold Coffee", category: "Drinks",
    price: 119, oldPrice: 149, rating: 4.6, tag: "COFFEE",
    description: "Chilled coffee blended with ice cream.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
  },
  {
    id: 20, name: "Fresh Lime Soda", category: "Drinks",
    price: 69, oldPrice: 89, rating: 4.3, tag: "REFRESHING",
    description: "Fresh lime with a sparkling finish.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
  },
  {
    id: 21, name: "Paneer Wrap", category: "Snacks",
    price: 139, oldPrice: 169, rating: 4.5, tag: "FILLING",
    description: "Spiced paneer wrapped in a soft flatbread.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700"
  },
  {
    id: 22, name: "Hakka Noodles", category: "Chinese",
    price: 159, oldPrice: 199, rating: 4.4, tag: "WOK TOSSED",
    description: "Noodles tossed with vegetables and sauces.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700"
  },
  {
    id: 23, name: "Manchurian", category: "Chinese",
    price: 149, oldPrice: 189, rating: 4.5, tag: "SPICY",
    description: "Crispy vegetable balls in tangy sauce.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 24, name: "Dal Tadka Meal", category: "Indian",
    price: 179, oldPrice: 219, rating: 4.6, tag: "COMBO",
    description: "Dal tadka served with rice and roti.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
  }
];

const categories = [
  "All", "Burgers", "Pizza", "Indian", "Pasta",
  "Snacks", "Chinese", "Desserts", "Drinks"
];

let razorpayScriptPromise;

function loadRazorpayScript() {
  if (window.Razorpay) {
    return Promise.resolve();
  }

  if (!razorpayScriptPromise) {
    razorpayScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => {
        if (window.Razorpay) {
          resolve();
          return;
        }

        razorpayScriptPromise = null;
        reject(new Error("Razorpay checkout did not initialize. Please try again."));
      };
      script.onerror = () => {
        razorpayScriptPromise = null;
        reject(new Error("Unable to load Razorpay checkout. Check your connection and try again."));
      };
      document.body.appendChild(script);
    });
  }

  return razorpayScriptPromise;
}

function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [pendingPayment, setPendingPayment] = useState(null);
  const [upiPayment, setUpiPayment] = useState(null);

  const user = JSON.parse(
    localStorage.getItem("luxjuris_current_user") || "null"
  );

  const filteredFoods = useMemo(() => {
    return foodItems.filter((food) => {
      const matchesCategory =
        category === "All" || food.category === category;

      const matchesSearch = food.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const cartItems = foodItems.filter((food) => cart[food.id] > 0);

  const totalQuantity = cartItems.reduce(
    (total, food) => total + cart[food.id], 0
  );

  const subtotal = cartItems.reduce(
    (total, food) => total + food.price * cart[food.id], 0
  );

  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 30;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + tax;

  const addToCart = (food) => {
    setUpiPayment(null);
    setCart((previous) => ({
      ...previous,
      [food.id]: (previous[food.id] || 0) + 1
    }));
  };

  const updateQuantity = (id, change) => {
    setUpiPayment(null);
    setCart((previous) => {
      const newQuantity = (previous[id] || 0) + change;
      const updated = { ...previous };

      if (newQuantity <= 0) {
        delete updated[id];
      } else {
        updated[id] = newQuantity;
      }

      return updated;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("luxjuris_current_user");
    navigate("/", { replace: true });
  };

  const verifyPayment = async (paymentResponse) => {
    setCheckoutError("");
    setPaymentProcessing(true);

    try {
      const verificationResponse = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: paymentResponse.razorpay_order_id,
          paymentId: paymentResponse.razorpay_payment_id,
          signature: paymentResponse.razorpay_signature,
        }),
      });
      const verificationData = await verificationResponse.json();

      if (!verificationResponse.ok || !verificationData.verified) {
        throw new Error(
          verificationData.error ||
            "Payment status could not be confirmed. Retry verification instead of paying again."
        );
      }

      setCart({});
      setPendingPayment(null);
      setShowCheckout(false);
      alert(`Payment successful. Order ID: ${verificationData.orderId}`);
    } catch (error) {
      setCheckoutError(
        error instanceof Error
          ? error.message
          : "Payment status could not be confirmed. Retry verification instead of paying again."
      );
    } finally {
      setPaymentProcessing(false);
    }
  };

  const placeOrder = async () => {
    if (totalQuantity === 0 || paymentProcessing) return;

    if (pendingPayment) {
      await verifyPayment(pendingPayment);
      return;
    }

    if (paymentMethod === "cod") {
      setCheckoutError("");
      setShowCheckout(false);
      alert(
        "Cash on Delivery selected. No online payment was taken. COD orders are not saved by this demo yet, so your cart has been kept."
      );
      return;
    }

    setCheckoutError("");
    setPaymentProcessing(true);

    if (paymentMethod === "upi") {
      try {
        const qrResponse = await fetch("/api/payments/upi-qr", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: cartItems.map((food) => ({
              id: food.id,
              quantity: cart[food.id],
            })),
          }),
        });
        const qrData = await qrResponse.json();

        if (!qrResponse.ok) {
          throw new Error(qrData.error || "Unable to create the UPI QR code.");
        }

        if (qrData.amount !== grandTotal) {
          throw new Error("Cart prices changed. Refresh the page before paying.");
        }

        setUpiPayment(qrData);
      } catch (error) {
        setCheckoutError(
          error instanceof Error ? error.message : "Unable to create the UPI QR code."
        );
      } finally {
        setPaymentProcessing(false);
      }

      return;
    }

    try {
      const configResponse = await fetch("/api/payments/config");
      const paymentConfig = await configResponse.json();

      if (!configResponse.ok || !paymentConfig.razorpayKeyId) {
        throw new Error("Configure Razorpay test or live keys on the server to accept card payments.");
      }

      await loadRazorpayScript();

      const orderResponse = await fetch("/api/payments/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartItems.map((food) => ({
            id: food.id,
            quantity: cart[food.id],
          })),
        }),
      });
      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(orderData.error || "Unable to start payment.");
      }

      if (orderData.order.amount !== grandTotal * 100) {
        throw new Error("Cart prices changed. Refresh the page before paying.");
      }

      let verificationStarted = false;
      const checkout = new window.Razorpay({
        key: paymentConfig.razorpayKeyId,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "LUXJURIS",
        description: "Food order payment",
        order_id: orderData.order.id,
        prefill: {
          name: user?.name || "",
          email: user?.email || "",
        },
        config: {
          display: {
            blocks: {
              card_only: {
                name: "Pay using card",
                instruments: [{ method: "card" }],
              },
            },
            sequence: ["block.card_only"],
            preferences: { show_default_blocks: false },
          },
        },
        theme: { color: "#244534" },
        handler: (paymentResponse) => {
          verificationStarted = true;
          setPendingPayment(paymentResponse);
          void verifyPayment(paymentResponse);
        },
        modal: {
          ondismiss: () => {
            if (!verificationStarted) {
              setPaymentProcessing(false);
            }
          },
        },
      });

      checkout.on("payment.failed", (event) => {
        setCheckoutError(
          event.error?.description || "Payment failed. Please try again."
        );
        setPaymentProcessing(false);
      });
      checkout.open();
    } catch (error) {
      setCheckoutError(
        error instanceof Error ? error.message : "Unable to start payment."
      );
      setPaymentProcessing(false);
    }
  };

  return (
    <div className="lux-home">

      {/* HEADER */}
      <header className="lux-header">
        <div className="lux-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <span className="lux-logo-icon">L</span>
          <span>LUXJURIS</span>
        </div>

        <div className="header-location">
          <span>DELIVERING TO</span>
          <strong>📍 Your location</strong>
        </div>

        <div className="header-actions">
          <a href="#menu">Explore Menu</a>
          <a href="#cart">My Cart ({totalQuantity})</a>
          <span className="user-name">
            Hi, {user?.name?.split(" ")[0] || "Guest"}
          </span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="lux-hero">
        <div className="hero-content">
          <span className="hero-eyebrow">A BETTER WAY TO DINE</span>
          <h1>
            Good food.
            <br />
            <span>Beautiful moments.</span>
          </h1>
          <p>
            Discover delicious meals, exceptional flavours
            and everyday favourites delivered to your door.
          </p>
          <a href="#menu" className="hero-button">EXPLORE MENU ↗</a>
          <div className="hero-trust">
            <span>★ 4.8 Customer rating</span>
            <span>• Freshly prepared</span>
            <span>• Easy ordering</span>
          </div>
        </div>
      </section>

      {/* SERVICE STRIP */}
      <section className="service-strip">
        <div><span>⚡</span><p><strong>Quick delivery</strong><small>Fast doorstep service</small></p></div>
        <div><span>🥬</span><p><strong>Fresh ingredients</strong><small>Quality you can taste</small></p></div>
        <div><span>🍽️</span><p><strong>24+ choices</strong><small>Something for everyone</small></p></div>
        <div><span>🔒</span><p><strong>Secure checkout</strong><small>Demo payment experience</small></p></div>
      </section>

      {/* MAIN CONTENT */}
      <main className="shop-layout">

        <section className="menu-section" id="menu">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">OUR MENU</span>
              <h2>Explore delicious food</h2>
              <p>Handpicked favourites, made for every craving.</p>
            </div>
            <span className="menu-count">24 ITEMS</span>
          </div>

          <div className="search-bar">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search for pizza, burger, biryani..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")}>Clear</button>
            )}
          </div>

          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "category-btn active" : "category-btn"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="food-grid">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onAdd={addToCart}
                quantity={cart[food.id] || 0}
              />
            ))}
          </div>

          {filteredFoods.length === 0 && (
            <div className="empty-search">
              <h3>No food found</h3>
              <p>Try searching for another dish.</p>
            </div>
          )}
        </section>

        {/* CART AND BILL */}
        <aside className="cart-panel" id="cart">
          <div className="cart-heading">
            <div>
              <span className="section-eyebrow">YOUR ORDER</span>
              <h2>My Cart</h2>
            </div>
            <span className="cart-count">{totalQuantity}</span>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛍️</div>
              <h3>Your cart is empty</h3>
              <p>Add delicious food from our menu to get started.</p>
              <a href="#menu">Explore menu ↓</a>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((food) => (
                  <div className="cart-item" key={food.id}>
                    <img src={food.image} alt={food.name} />

                    <div className="cart-item-details">
                      <h4>{food.name}</h4>
                      <p>₹{food.price} × {cart[food.id]}</p>
                      <strong>₹{food.price * cart[food.id]}</strong>
                    </div>

                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(food.id, -1)}>−</button>
                      <span>{cart[food.id]}</span>
                      <button onClick={() => updateQuantity(food.id, 1)}>+</button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="clear-cart"
                onClick={() => {
                  setUpiPayment(null);
                  setCart({});
                }}
              >
                Clear cart
              </button>
            </>
          )}

          <div className="bill-section">
            <h3>Bill Details</h3>
            <div className="bill-row">
              <span>Item total</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="bill-row">
              <span>Delivery fee</span>
              <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
            </div>
            <div className="bill-row">
              <span>Taxes (5%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="bill-row bill-total">
              <strong>Grand total</strong>
              <strong>₹{grandTotal}</strong>
            </div>
            {subtotal > 0 && subtotal < 499 && (
              <p className="delivery-hint">
                Add ₹{499 - subtotal} more for free delivery.
              </p>
            )}
          </div>

          <button
            className="checkout-btn"
            disabled={totalQuantity === 0}
            onClick={() => {
              setCheckoutError("");
              setShowCheckout(true);
            }}
          >
            PROCEED TO PAY · ₹{grandTotal}
            <span>→</span>
          </button>

          <p className="secure-note">UPI QR, card, and cash payment options</p>
        </aside>
      </main>

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div
          className="checkout-overlay"
          onClick={() => {
            if (!paymentProcessing) {
              setCheckoutError("");
              setShowCheckout(false);
            }
          }}
        >
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => {
                if (!paymentProcessing) {
                  setCheckoutError("");
                  setShowCheckout(false);
                }
              }}
              disabled={paymentProcessing}
            >
              ×
            </button>

            <span className="section-eyebrow">FINAL STEP</span>
            <h2>Complete your order</h2>
            <p className="checkout-subtitle">
              {paymentMethod === "cod"
                ? "Confirm your order and pay cash when it arrives."
                : paymentMethod === "card"
                  ? "Review your total and continue to Razorpay’s secure card checkout."
                  : "Scan the QR with any UPI app to pay directly."}
            </p>

            <div className="checkout-total">
              <span>Amount payable</span>
              <strong>₹{grandTotal}</strong>
            </div>

            <h3>Select payment method</h3>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={() => {
                  setPaymentMethod("upi");
                  setUpiPayment(null);
                  setCheckoutError("");
                }}
                disabled={paymentProcessing || Boolean(pendingPayment) || Boolean(upiPayment)}
              />
              <span className="payment-option-details">
                <strong>UPI / Scan QR</strong>
                <small>Scan a QR with a UPI app to pay directly to the merchant.</small>
              </span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={() => {
                  setPaymentMethod("card");
                  setUpiPayment(null);
                  setCheckoutError("");
                }}
                disabled={paymentProcessing || Boolean(pendingPayment) || Boolean(upiPayment)}
              />
              <span className="payment-option-details">
                <strong>Credit / Debit Card</strong>
                <small>Enter card details securely in Razorpay Checkout.</small>
              </span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => {
                  setPaymentMethod("cod");
                  setUpiPayment(null);
                  setCheckoutError("");
                }}
                disabled={paymentProcessing || Boolean(pendingPayment) || Boolean(upiPayment)}
              />
              <span className="payment-option-details">
                <strong>Cash on Delivery</strong>
                <small>Pay cash when your order arrives.</small>
              </span>
            </label>

            {paymentMethod === "upi" && upiPayment ? (
              <div className="upi-qr-panel" aria-live="polite">
                <QRCodeSVG value={upiPayment.upiUri} size={210} includeMargin />
                <p>Scan with your UPI app to pay ₹{upiPayment.amount}.</p>
                <p>UPI ID: <strong>{upiPayment.upiId}</strong></p>
                <p>Reference: <strong>{upiPayment.reference}</strong></p>
                <a className="upi-open-link" href={upiPayment.upiUri}>
                  Open UPI app
                </a>
                <p className="upi-manual-note">
                  Direct UPI is not verified automatically. Check your UPI account before treating this payment as received.
                </p>
              </div>
            ) : (
              <button
                className="place-order-btn"
                onClick={placeOrder}
                disabled={paymentProcessing}
              >
                {paymentProcessing
                  ? pendingPayment
                    ? "VERIFYING PAYMENT..."
                    : "OPENING SECURE CHECKOUT..."
                  : pendingPayment
                    ? "RETRY PAYMENT VERIFICATION"
                    : paymentMethod === "cod"
                      ? `CONFIRM CASH ON DELIVERY · ₹${grandTotal}`
                      : paymentMethod === "card"
                        ? `PAY BY CARD · ₹${grandTotal}`
                        : `GENERATE UPI QR · ₹${grandTotal}`}
              </button>
            )}
            <p
              className={checkoutError ? "payment-error" : "demo-warning"}
              role={checkoutError ? "alert" : undefined}
            >
              {checkoutError ||
                (paymentMethod === "upi"
                  ? "Direct UPI payments require manual confirmation."
                  : paymentMethod === "cod"
                    ? "No online payment will be taken."
                    : "Card payments are processed securely by Razorpay.")}
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="lux-footer">
        <div className="lux-logo">
          <span className="lux-logo-icon">L</span>
          <span>LUXJURIS</span>
        </div>
        <p>Exceptional food. Delivered beautifully.</p>
        <span>© 2026 LUXJURIS. ALL RIGHTS RESERVED.</span>
      </footer>

    </div>
  );
}

export default Home;
