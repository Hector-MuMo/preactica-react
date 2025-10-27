import { useProduct } from "../hooks/useProduct";
import styles from "../styles/styles.module.css";

import { createContext } from "react";
import {
  ProductCardProps,
  ProductContextProps,
} from "../interfaces/productInterface";

export const ProductContext = createContext({} as ProductContextProps);
const { Provider } = ProductContext;

export const ProductCard = ({ product, children }: ProductCardProps) => {
  const { count, increaseBy } = useProduct();

  return (
    <Provider
      value={{
        count,
        increaseBy,
        product,
      }}
    >
      <div className={styles.productCard}>
        {children}

        {/* <ProductImg img={img} />

<ProductTitle title={title} />

<ProductButtons count={count} increaseBy={increaseBy} /> */}
      </div>
    </Provider>
  );
};

