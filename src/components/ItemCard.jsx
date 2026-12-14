import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <h2>{item.name}</h2>
      <p><strong>Position:</strong> {item.category}</p>
      <p><strong>Country:</strong> {item.country}</p>
      <Link className="btn" to={`/items/${item.id}`}>
        View details
      </Link>
    </article>
  );
}