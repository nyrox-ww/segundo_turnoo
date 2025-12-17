import "./ProductItem.css";
import AddButton from "./AddButton";
import VegIndicator from "./VegIndicator";

interface Props {
  name: string;
  description: string;
  price: number;
}

export default function ProductItem({ name, description, price }: Props) {
  return (
    <div className="product-card">
      <div className="product-info">
        <VegIndicator />
        <h3>{name}</h3>
        <p>{description}</p>
        <span className="price">Bs {price}</span>
      </div>

      
      <div className="product-btn">
        <AddButton />
      </div>
    </div>
  );
}
