import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Loader from "../../components/Loader/Loader";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import "./Category.css";

export function Category() {
  const { id } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  // Фильтры и сортировка
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sortOrder, setSortOrder] = useState("default"); // 'asc' | 'desc'

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3333/categories/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка сети: " + res.status);
        return res.json();
      })
      .then((data) => {
        setCategory(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Не удалось загрузить данные:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;

  // Фильтрация и сортировка
  let filteredProducts = category.data;

  // Фильтр по цене
  const min = minPrice === "" ? -Infinity : Number(minPrice);
  const max = maxPrice === "" ? Infinity : Number(maxPrice);
  filteredProducts = filteredProducts.filter((p) => {
    const price = p.discont_price || p.price;
    return price >= min && price <= max;
  });

  // Только со скидкой
  if (onlyDiscount) {
    filteredProducts = filteredProducts.filter((p) => p.discont_price);
  }

  // После фильтрации:
  if (sortOrder !== "default") {
    filteredProducts.sort((a, b) => {
      const priceA = a.discont_price || a.price;
      const priceB = b.discont_price || b.price;
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });
  }

  return (
    <div className="category">
      <h1 className="category-title">{category.category.title}</h1>

      <div className="filters">
        <div className="filter">
          Price
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            placeholder="from"
            min="0"
          />
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="to"
            min="0"
          />
        </div>

        <label className="filter">
          Discounted items
          <input
            type="checkbox"
            checked={onlyDiscount}
            onChange={(e) => setOnlyDiscount(e.target.checked)}
          />
        </label>
        <div className="filter">
          Sorted
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="default">by default</option>
            <option value="asc">Price: low to high</option>
            <option value="desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="products-box">
        {filteredProducts.map((product) => (
          <ProductCard {...product} key={product.id} />
        ))}
      </div>
    </div>
  );
}
