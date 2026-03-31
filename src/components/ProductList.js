import bag from "../images/bag.jpg";
import headphones from "../images/headphones.jpg";
import keyboard from "../images/keyboard.jpg";
import laptop from "../images/laptop.jpg";
import perfume from "../images/perfume.jpg";
import phone from "../images/phone.jpg";
import shoes from "../images/shoes.jpg";
import sunglasses from "../images/sunglasses.jpg";
import tshirt from "../images/tshirt.jpg";
import watch from "../images/watch.jpg";
import mouse from "../images/mouse.jpg";
import speaker from "../images/speaker.jpg";

const products = [
  { id: 1,  name: "Bag",         price: "₹799",   img: bag },
  { id: 2,  name: "Headphones",  price: "₹999",   img: headphones },
  { id: 3,  name: "Keyboard",    price: "₹1,299", img: keyboard },
  { id: 4,  name: "Laptop",      price: "₹49,999",img: laptop },
  { id: 5,  name: "Perfume",     price: "₹999",   img: perfume },
  { id: 6,  name: "Phone",       price: "₹14,999",img: phone },
  { id: 7,  name: "Shoes",       price: "₹1,499", img: shoes },
  { id: 8,  name: "Sunglasses",  price: "₹699",   img: sunglasses },
  { id: 9,  name: "T-Shirt",     price: "₹499",   img: tshirt },
  { id: 10, name: "Watch",       price: "₹1,999", img: watch },
  { id: 11, name: "Mouse",       price: "₹599",   img: mouse },
  { id: 12, name: "Speaker",     price: "₹1,999", img: speaker },
];

export default function ProductList() {
  return (
    <div className="products">
      <h2>Our Products</h2>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}