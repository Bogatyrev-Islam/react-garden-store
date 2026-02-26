import { Routes, Route } from "react-router-dom";
// static components
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
// pages
import { MainPage } from "./pages/MainPage/MainPage";
import { Categories } from "./pages/Categories/Categories";
import { Category } from "./pages/Category/Category";
import { AllProducts } from "./pages/AllProducts/AllProducts";
import { AllSales } from "./pages/AllSales/AllSales";
import { Cart } from "./pages/Cart/Cart";
import { NotFound } from "./pages/NotFound/NotFound";
import { ProductPage } from "./pages/ProductPage/ProductPage";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:id" element={<Category />} />
          <Route path="/products" element={<AllProducts />} />
          <Route path="/sales" element={<AllSales />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/product/:id" element={<ProductPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
