import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Modal } from "../../components/Modal/Modal";
import "./MainPage.css";
import Loader from "../../components/Loader/Loader";
import home from "../../assets/home.jpg";
import discount from "../../assets/discount.png";

export function MainPage() {
  const [categories, setCategories] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("http://localhost:3333/categories/all")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ошибка сети: " + response.status);
        }
        return response.json();
      })
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Не удалось загрузить данные:", error);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      email: e.target.email.value,
    };

    fetch("http://localhost:3333/sale/send", {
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

  return (
    <div>
      <div className="main-page-container">
        <img src={home} alt="Изображение" />
        <div className="main-page-content">
          <h1>Amazing Discounts on Garden Products!</h1>
          <Link to="/sales">
            <button>Check out</button>
          </Link>
        </div>
      </div>
      <div className="categories-cont">
        <div className="categories-cont-title">
          <h1>Categories</h1>
          <hr />
          <Link to="/categories">
            <button className="categories-cont-button">All categories </button>
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <ul className="categories-list">
            {categories.slice(0, 4).map((category) => (
              <li className="category-card-home" key={category.id}>
                <Link
                  to={`/categories/${category.id}`}
                  className="category-link"
                >
                  <img
                    className="category-image"
                    src={`http://localhost:3333/` + category.image}
                    alt={category.title}
                  />
                  <p className="category-title">{category.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="discount-cont">
        <h1>5% off on the first order</h1>
        <div className="discount-grid">
          <img src={discount} alt="Изображение" />
          <form className="discount-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" name="name" required />
            <input
              type="text"
              placeholder="Phone number"
              name="phone"
              required
            />
            <input type="email" placeholder="Email" name="email" required />
            <button>Get a discount</button>
          </form>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h1>Скидка запрошена!</h1>
        <p>
          Запрос на получение персональной скидки отправлен, ожидайте ответа.
        </p>
        <button onClick={() => setIsModalOpen(false)}>OK</button>
      </Modal>
    </div>
  );
}
