import { useEffect, useState } from "react";
import Loader from "../../components/Loader/Loader";
import "./AllProducts.css";
import { ProductCard } from "../../components/ProductCard/ProductCard";

export function AllProducts() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3333/products/all`)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка сети: " + res.status);
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Не удалось загрузить данные:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  let filteredProducts = [...products];

  // Фильтр по цене
  const min = minPrice === "" ? -Infinity : Number(minPrice);
  const max = maxPrice === "" ? Infinity : Number(maxPrice);
  filteredProducts = filteredProducts.filter((p) => {
    const price = p.discont_price !== null ? p.discont_price : p.price;
    return price >= min && price <= max;
  });

  // Только со скидкой
  if (onlyDiscount) {
    filteredProducts = filteredProducts.filter((p) => p.discont_price !== null);
  }

  // Сортировка
  if (sortOrder !== "default") {
    filteredProducts.sort((a, b) => {
      const priceA = a.discont_price !== null ? a.discont_price : a.price;
      const priceB = b.discont_price !== null ? b.discont_price : b.price;
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });
  }

  return (
    <div className="all-products">
      <h1>All products</h1>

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
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
}
