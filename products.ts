export type Product = {
  id: string;
  name: string;
  kind: string;
  price: number;
};

// Sample products and prices. Replace them with your own catalog, or load it from your store.
// Use full names with the model number. The compatibility check depends on them.
export const products: Product[] = [
  { id: "ink-hp-67xl", name: "HP 67XL Ink Cartridge", kind: "Printer ink", price: 24.99 },
  { id: "ink-epson-522", name: "Epson 522 Ink Bottle", kind: "Printer ink", price: 14.99 },
  { id: "case-apple-17pro", name: "Apple Silicone Case for iPhone 17 Pro", kind: "Phone case", price: 49 },
  { id: "case-otterbox-16pro", name: "OtterBox Defender Case for iPhone 16 Pro", kind: "Phone case", price: 64.95 },
  { id: "charger-samsung-45w", name: "Samsung 45W Power Adapter EP-T4510", kind: "Charger", price: 49.99 },
  { id: "charger-apple-magsafe", name: "Apple MagSafe Charger", kind: "Charger", price: 39 },
  { id: "controller-dualsense", name: "DualSense Wireless Controller", kind: "Game controller", price: 74.99 },
  { id: "ssd-samsung-990pro", name: "Samsung 990 Pro SSD with Heatsink", kind: "Storage", price: 189.99 },
];

/** Finds products by words in the name or kind. The best matches come first. */
export function searchProducts(query: string, limit = 5): Product[] {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 1);
  return products
    .map((product) => {
      const text = `${product.name} ${product.kind}`.toLowerCase();
      return { product, score: words.filter((word) => text.includes(word.replace(/s$/, ""))).length };
    })
    .filter((match) => match.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((match) => match.product);
}
