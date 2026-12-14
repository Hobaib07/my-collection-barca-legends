import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <section>
      <h1>Welcome to My FC Barcelona Legends Collection</h1>
      <p>Total legends in collection: {items.length}</p>
      <Link className="btn" to="/items">
        Browse All Legends
      </Link>
    </section>
  );
}