import { Link } from "react-router-dom";
import { useCartTotal } from "../../hooks/useCartTotal";
import logo from "../../assets/logo.png";
import cart from "../../assets/cart.png";
import "./Header.css";

export function Header() {
  const totalItems = useCartTotal();

  return (
    <header>
      <Link to="/">
        <img className="logo-img" src={logo} alt="logo" />
      </Link>
      <ul className="navigation">
        <Link to="/">
          <li>Main Page</li>
        </Link>
        <Link to="/categories">
          <li>Categories</li>
        </Link>
        <Link to="/products">
          <li>All products</li>
        </Link>
        <Link to="/sales">
          <li>All sales</li>
        </Link>
      </ul>
      <Link to="/cart">
        <div className="cart-status">{totalItems}</div>
        <img className="cart-img" src={cart} alt="cart" />
      </Link>
    </header>
  );
}
