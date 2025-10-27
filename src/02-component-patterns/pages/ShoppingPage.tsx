import {
  ProductButtons,
  ProductImg,
  ProductTitle,
  ProductCard,
} from "../components";

import coffe from "../../coffee-mug.png";
import "../styles/custom-styles.css";

const product = {
  id: "1",
  title: "Coffe Mug",
  img: coffe,
};

const ShoppingPage = () => {
  return (
    <div>
      <h1>Shopping Store</h1>
      <hr />
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        <ProductCard product={product} className="bg-dark text-white">
          {/* Existen dos formas de crear el compound component pattern 
          (patrón de crración de componentes donde el padre puede recibir varios hijos)*/}

          {/* 1 */}
          <ProductImg className="custom-image" />
          <ProductTitle className="text-bold" />
          <ProductButtons className="custom-buttons" />
        </ProductCard>
        {/* 2 */}
        <ProductCard product={product} className="bg-dark text-white">
          <ProductCard.Image className="custom-image" />
          <ProductCard.Title title="Hola mundo" className="text-bold" />
          <ProductCard.Buttons className="custom-buttons" />
        </ProductCard>
        <ProductCard product={product} style={{ backgroundColor: "#70D1F8" }}>
          <ProductImg
            style={{
              boxShadow: "10px 10px 10px rgba(0,0,0,0.2)",
            }}
          />
          <ProductTitle style={{ fontWeight: "bold" }} />
          <ProductButtons style={{ display: "flex", justifyContent: "end" }} />
        </ProductCard>
      </div>
    </div>
  );
};

export default ShoppingPage;
