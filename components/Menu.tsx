import "./Menu.css";
import ProductList from "./ProductList";

export default function Menu() {
  return (
    <section className="menu">
      <h2>Milk Shakes</h2>
      <div className="menu-line"></div>
      <ProductList />
    </section>
  );
}
