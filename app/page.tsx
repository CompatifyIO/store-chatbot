import { products } from "@/lib/products";
import { store } from "@/lib/store";
import { Chat } from "./chat";

export default function Page() {
  return (
    <main className="store">
      <section className="shelf" aria-labelledby="store-name">
        <h1 id="store-name">{store.name}</h1>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <span className="product">{product.name}</span>
              <span className="kind">{product.kind}</span>
              <span className="price">${product.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </section>
      <Chat />
    </main>
  );
}
