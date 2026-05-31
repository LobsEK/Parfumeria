import Nav from "@/components/Nav";
import RevealOnScroll from "@/components/RevealOnScroll";
import HomeClient from "@/components/HomeClient";
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  const featured = PRODUCTS.slice(0, 4);
  return (
    <>
      <Nav />
      <RevealOnScroll />
      <HomeClient featuredProducts={featured} />
    </>
  );
}
