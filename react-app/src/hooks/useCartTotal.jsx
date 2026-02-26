import { useState, useEffect } from "react";

export function useCartTotal() {
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const calculateTotal = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const total = cart.reduce((sum, item) => sum + item.quantity, 0);
      setTotalItems(total);
    };

    calculateTotal();

    window.addEventListener("storage", calculateTotal);

    const handleCartUpdate = () => calculateTotal();
    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("storage", calculateTotal);
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);

  return totalItems;
}
