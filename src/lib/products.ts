export interface Product {
  id: string;
  brand: string;
  name: string;
  size: string;
  price: number; // EUR cents
  image: string;
  category: "dámske" | "pánske" | "unisex" | "starostlivosť";
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "chanel-n5-100ml",
    brand: "Chanel",
    name: "N°5",
    size: "100 ml EDP",
    price: 18900,
    image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "dámske",
    description: "Ikonická vôňa s kvetinovým-aldehydovým charakterom. Timeless elegancia.",
  },
  {
    id: "dior-sauvage-100ml",
    brand: "Dior",
    name: "Sauvage",
    size: "100 ml EDT",
    price: 12500,
    image: "https://images.pexels.com/photos/1557652/pexels-photo-1557652.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "pánske",
    description: "Svieža a drsná vôňa s bergamotom a ambroxanom. Moderný klasik.",
  },
  {
    id: "tomford-blackorchid-50ml",
    brand: "Tom Ford",
    name: "Black Orchid",
    size: "50 ml EDP",
    price: 16500,
    image: "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "unisex",
    description: "Luxusná orientálna vôňa s čiernou orchideou, čokoládou a pačuli.",
  },
  {
    id: "hermes-terre-75ml",
    brand: "Hermès",
    name: "Terre d'Hermès",
    size: "75 ml EDT",
    price: 13800,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "pánske",
    description: "Zemitá mineralická vôňa s grepom, cédrom a vetiverom.",
  },
  {
    id: "jomalone-peony-100ml",
    brand: "Jo Malone",
    name: "Peony & Blush Suede",
    size: "100 ml Cologne",
    price: 14900,
    image: "https://images.pexels.com/photos/5632403/pexels-photo-5632403.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "dámske",
    description: "Romantická kvetinová vôňa s pivonkou, jablkom a broskyňou.",
  },
  {
    id: "byredo-gypsy-water-100ml",
    brand: "Byredo",
    name: "Gypsy Water",
    size: "100 ml EDP",
    price: 23500,
    image: "https://images.pexels.com/photos/5659052/pexels-photo-5659052.jpeg?auto=compress&cs=tinysrgb&w=600",
    category: "unisex",
    description: "Lesná drevitá vôňa s bergamotom, borovicou a vanilkou.",
  },
];
