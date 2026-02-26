import { Link } from "react-router-dom";
import notFoundPng from "../../assets/404.png";
import "./NotFound.css";

export function NotFound() {
  return (
    <div className="not-found">
      <img
        className="notFoundPng"
        src={notFoundPng}
        alt="Страницы не существует"
      />
      <div className="info-section">
        <h1>Page Not Found</h1>
        <p className="text">
          We’re sorry, the page you requested could not be found. Please go back
          to the homepage.
        </p>
        <Link to="/">
          <button className="back-button">Go Home</button>
        </Link>
      </div>
    </div>
  );
}
