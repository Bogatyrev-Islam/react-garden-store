import { useEffect, useState } from "react";
import Loader from "../../components/Loader/Loader";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import "./AllSales.css";

export function AllSales() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:3333/products/all`)
      .then((res) => {
        if (!res.ok) throw new Error("Ошибка сети: " + res.status);
        return res.json();
      })
      .then((data) => {
        const discounted = data.filter((p) => p.discont_price !== null);
        setProducts(discounted);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Не удалось загрузить данные:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader />;

  let filteredProducts = [...products];

  const min = minPrice === "" ? -Infinity : Number(minPrice);
  const max = maxPrice === "" ? Infinity : Number(maxPrice);
  filteredProducts = filteredProducts.filter((p) => {
    const price = p.discont_price;
    return price >= min && price <= max;
  });

  if (sortOrder !== "default") {
    filteredProducts.sort((a, b) => {
      const priceA = a.discont_price;
      const priceB = b.discont_price;
      return sortOrder === "asc" ? priceA - priceB : priceB - priceA;
    });
  }

  return (
    <div className="all-sales">
      <h1>Discounted items</h1>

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
