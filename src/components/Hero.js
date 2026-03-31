import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <h1>Welcome to ShopEasy</h1>
      <p>Best products at best prices</p>
      <button onClick={() => navigate("/products")}>
        Shop Now
      </button>
    </div>
  );
}