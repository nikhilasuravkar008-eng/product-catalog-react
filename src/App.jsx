import { useState } from "react";
import "./App.css";

import products from "./data/products";
import ProductCard from "./components/ProductCard";

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter(
    (product) => {

      const matchSearch =
        product.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchCategory =
        category === "All" ||
        product.category === category;

      return (
        matchSearch &&
        matchCategory
      );
    }
  );

  return (
    <div className="container">

      <h1>Product Catalog</h1>

      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <div className="filter-buttons">

        <button
          onClick={() =>
            setCategory("All")
          }
        >
          All
        </button>

        <button
          onClick={() =>
            setCategory("Robotics")
          }
        >
          Robotics
        </button>

        <button
          onClick={() =>
            setCategory("AI")
          }
        >
          AI
        </button>

        <button
          onClick={() =>
            setCategory("Coding")
          }
        >
          Coding
        </button>

      </div>

      <p>
        Showing {filteredProducts.length} Products
      </p>

      <div className="products-grid">

        {filteredProducts.map(
          (product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              category={product.category}
              image={product.image}
            />
          )
        )}

      </div>

    </div>
  );
}

export default App;