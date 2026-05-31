import { PRODUCTS } from "@/lib/products";
import EshopClient from "./EshopClient";

export default function EshopPage() {
  return <EshopClient products={PRODUCTS} />;
}
