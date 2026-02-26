import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../../components/Loader/Loader";
import "./Categories.css";

export function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="categories">
      <h1>Categories</h1>
      {loading ? (
        <Loader />
      ) : (
        <ul className="categories-list">
          {categories.map((category) => (
            <li className="category-card" key={category.id}>
              <Link to={`/categories/${category.id}`} className="category-link">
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
  );
}
