import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

export default function Items() {
  const [query, setQuery] = useState("");

  const filteredItems = items.filter((item) => {
    const text = query.trim().toLowerCase();
    return (
      item.name.toLowerCase().includes(text) ||
      item.category.toLowerCase().includes(text) ||
      item.country.toLowerCase().includes(text)
    );
  });

  return (
    <section>
      <h1>FC Barcelona Legends</h1>

      <div className="search-box">
        <label htmlFor="search">Search:</label>
        <input
          id="search"
          type="text"
          placeholder="Search by name, position, or country..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <p className="count-line">
        Showing {filteredItems.length} of {items.length}
      </p>

      {filteredItems.length === 0 ? (
        <p className="empty-msg">Nothing found matching your search.</p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}