import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((entry) => entry.id === Number(id));

  if (!item) {
    return (
      <section>
        <h1>Player Not Found</h1>
        <p>No legend exists with ID "{id}".</p>
        <button className="btn" onClick={() => navigate("/items")}>
          Back to list
        </button>
      </section>
    );
  }

  return (
    <section>
      <h1>{item.name}</h1>
      <p><strong>ID:</strong> {item.id}</p>
      <p><strong>Position:</strong> {item.category}</p>
      <p><strong>Era:</strong> {item.era}</p>
      <p><strong>Country:</strong> {item.country}</p>
      <button className="btn" onClick={() => navigate("/items")}>
        Back to list
      </button>
    </section>
  );
}