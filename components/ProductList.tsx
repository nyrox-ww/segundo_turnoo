import "./ProductList.css";
import ProductItem from "./ProductItem";

export default function ProductList() {
  return (
    <div className="product-list">
      <ProductItem
        name="Crunchy Butterscotch"
        description="Butterscotch & Cashews"
        price={18}
      />
      <ProductItem
        name="Supermans Secret"
        description="Peanut Butter . Dry fruit . With Vanilla Ice Cream"
        price={21}
      />
      <ProductItem
        name="Wonder Woman Shake"
        description="Saffron . With Vanilla Ice Cream"
        price={19}
      />
    </div>
  );
}
