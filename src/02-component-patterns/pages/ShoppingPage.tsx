
import { ProductButtons, ProductImg, ProductTitle, ProductCard } from "../components";

import coffe from "../../coffee-mug.png";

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
        <ProductCard product={product}>
          {/* Existen dos formas de crear el compound component pattern 
          (patrón de crración de componentes donde el padre puede recibir varios hijos)*/}

          {/* 1 */}
          <ProductImg />
          <ProductTitle />
          <ProductButtons />
        </ProductCard>
          {/* 2 */}
        {/* <ProductCard product={product}>
          <ProductCard.Image />
          <ProductCard.Title title="Hola mundo" />
          <ProductCard.Buttons />
        </ProductCard> */}
      </div>
    </div>
  );
};

export default ShoppingPage;
