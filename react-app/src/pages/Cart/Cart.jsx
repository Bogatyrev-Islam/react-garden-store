import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Modal } from "../../components/Modal/Modal";
import { useCartTotal } from "../../hooks/useCartTotal";
import "./Cart.css";

export function Cart() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const totalItems = useCartTotal();
  const [cartProducts, setCartProducts] = useState([]);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartProducts(cart);
  }, []);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    const updatedCart = cartProducts.map((item) =>
      item.id === productId ? { ...item, quantity: newQuantity } : item,
    );

    setCartProducts(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeFromCart = (productId) => {
    const updatedCart = cartProducts.filter((item) => item.id !== productId);
    setCartProducts(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const getTotalPrice = () => {
    return cartProducts.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  };

  const calculateOriginalPrice = (product) => {
    return product.price * 1.2;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      email: e.target.email.value,
    };

    fetch("http://localhost:3333/order/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Успех:", data);
        e.target.reset();
        setIsModalOpen(true);
      })
      .catch((err) => console.log("Ошибка:", err));
  };

  if (cartProducts.length === 0) {
    return (
      <div className="cart-page-container">
        <div className="cart-cont-title">
          <h1>Shopping cart</h1>
          <hr />
          <Link to="/products">
            <button className="cart-cont-button">Back to the store</button>
          </Link>
        </div>
        <div className="cart-empty">
          <p>Looks like you have no items in your basket currently.</p>
          <Link to="/products">
            <button>Continue Shopping</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-container">
      <div className="cart-cont-title">
        <h1>Shopping cart</h1>
        <hr />
        <Link to="/products">
          <button className="cart-cont-button">Back to the store</button>
        </Link>
      </div>

      <div className="cart-page-content">
        <ul className="cart-list">
          {cartProducts.map((product) => {
            const originalPrice = calculateOriginalPrice(product);

            return (
              <li key={product.id} className="cart-item">
                <img
                  src={`http://localhost:3333/${product.image}`}
                  alt={product.title}
                  className="cart-item-image"
                />

                <div className="cart-item-info">
                  <div className="cart-item-info-top">
                    <p>{product.title}</p>
                    <span
                      onClick={() => removeFromCart(product.id)}
                      className="cart-item-remove"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="icon icon-tabler icons-tabler-outline icon-tabler-x"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M18 6l-12 12" />
                        <path d="M6 6l12 12" />
                      </svg>
                    </span>
                  </div>

                  <div className="cart-item-info-bottom">
                    <div className="amount">
                      <button
                        onClick={() =>
                          updateQuantity(product.id, product.quantity - 1)
                        }
                        className="amount-button"
                      >
                        -
                      </button>
                      <span>{product.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(product.id, product.quantity + 1)
                        }
                        className="amount-button"
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-item-prices">
                      <span className="cart-item-discount-price">
                        ${(product.price * product.quantity).toFixed(2)}
                      </span>
                      <span className="cart-item-price">
                        ${(originalPrice * product.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="cart-summary">
          <h2>Order details</h2>
          <p>{totalItems} items</p>
          <div className="cart-total">
            <span>Total</span>
            <h1>${getTotalPrice().toFixed(2)}</h1>
          </div>
          <form className="cart-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" name="name" required />
            <input
              type="text"
              placeholder="Phone number"
              name="phone"
              required
            />
            <input type="email" placeholder="Email" name="email" required />
            <button className="btn-order">Order</button>
          </form>
        </div>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h1>Congratulations!</h1>
        <p>Your order has been successfully placed on the website.</p>
        <p>A manager will contact you shortly to confirm your order.</p>
        <button onClick={() => setIsModalOpen(false)}>OK</button>
      </Modal>
    </div>
  );
}
