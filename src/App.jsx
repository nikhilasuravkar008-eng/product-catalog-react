import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./App.css";

import products from "./data/products";
import ProductCard from "./components/ProductCard";
import ProductDetails from "./pages/ProductDetails";

function App() {

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const filteredProducts =
    products.filter((product) => {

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
    });

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <div className="container">

              <h1>Product Catalog</h1>

              <input
                type="text"
                placeholder="Search Product"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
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
                    setCategory(
                      "Robotics"
                    )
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
                    setCategory(
                      "Coding"
                    )
                  }
                >
                  Coding
                </button>

              </div>

              <p>
                Showing
                {" "}
                {filteredProducts.length}
                {" "}
                Products
              </p>

              <div className="products-grid">

                {filteredProducts.map(
                  (product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  )
                )}

              </div>

            </div>
          }
        />

        <Route
          path="/product/:id"
          element={
            <ProductDetails />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;