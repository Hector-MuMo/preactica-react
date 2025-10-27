import { JSX } from "react";
import { Props as ProductCardProps } from "../components/ProductCard";
import { ProductTitleProps } from "../components/ProductTitle";
import { ProductImgProps } from "../components/ProductImg";
import { ProductButtonsProps } from "../components/ProductButtons";


export interface Product {
  id: string;
  title: string;
  img?: string;
}

export interface ProductContextProps {
  count: number;
  increaseBy: (value: number) => void;
  product: Product;
}

export interface ProductCardHOCProps {
  ({ product, children }: ProductCardProps): JSX.Element;
  Buttons: ( Props: ProductButtonsProps ) => JSX.Element
  Image: ( Props: ProductImgProps ) => JSX.Element
  Title: ( Props: ProductTitleProps ) => JSX.Element
}