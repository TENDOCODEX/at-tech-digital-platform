
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Marketplace.css";

const categories = [
  "All",
  "Mobility Aids",
  "Hearing Aids",
  "Vision Aids",
  "Communication Aids",
  "Daily Living Aids",
  "Prosthetics & Orthotics",
];

const products = [
  {
    id: 1,
    name: "Manual Wheelchair",
    category: "Mobility Aids",
    price: 250,
    location: "Harare",
    status: "In Stock",
    image: "/images/Manual Wheelchair.jpg",
  },
  {
    id: 2,
    name: "Digital Hearing Aid",
    category: "Hearing Aids",
    price: 600,
    location: "Bulawayo",
    status: "In Stock",
    image: "/images/Digital Hearing Aid.jpg",
  },
  {
    id: 3,
    name: "White Cane",
    category: "Vision Aids",
    price: 30,
    location: "Harare",
    status: "New",
    image: "/images/White Cane.jpg",
  },
  {
    id: 4,
    name: "Communication Device",
    category: "Communication Aids",
    price: 450,
    location: "Mutare",
    status: "In Stock",
    image: "/images/communication devices.jpg",
  },
  {
    id: 5,
    name: "Prosthetic Leg",
    category: "Prosthetics & Orthotics",
    price: 800,
    location: "Harare",
    status: "New",
    image: "/images/Prosthetic Leg.jpg",
  },
  {
    id: 6,
    name: "Walking Frame",
    category: "Mobility Aids",
    price: 120,
    location: "Gweru",
    status: "In Stock",
    image: "/images/walking frame.jpg",
  },
  {
    id: 7,
    name: "Adjustable Care Bed",
    category: "Daily Living Aids",
    price: 1000,
    location: "Harare",
    status: "New",
    image: "/images/adjustable bed.jpg",
  },
  {
    id: 8,
    name: "Braille Display",
    category: "Vision Aids",
    price: 950,
    location: "Bulawayo",
    status: "In Stock",
    image: "/images/braille display.jpg",
  },
];

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = search.trim()
    ? Array.from(
        new Set([
          ...products.map((product) => product.name),
          ...categories.slice(1),
        ])
      )
        .filter((item) =>
          item.toLowerCase().includes(search.trim().toLowerCase())
        )
        .slice(0, 6)
    : [];

  function selectSuggestion(suggestion: string) {
    setSearch(suggestion);
    setShowSuggestions(false);
  }

  const [location, setLocation] = useState("All Zimbabwe");
  const [condition, setCondition] = useState("All");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("recent");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.trim().toLowerCase()) ||
        product.category.toLowerCase().includes(search.trim().toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesLocation =
        location === "All Zimbabwe" || product.location === location;

      const matchesCondition =
        condition === "All" || product.status === condition;

      const matchesStock =
        !inStockOnly || product.status === "In Stock";

      const matchesMin =
        minPrice === "" || product.price >= Number(minPrice);

      const matchesMax =
        maxPrice === "" || product.price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLocation &&
        matchesCondition &&
        matchesStock &&
        matchesMin &&
        matchesMax
      );
    })
    .sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      return b.id - a.id;
    });

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function resetFilters() {
    setActiveCategory("All");
    setSearch("");
    setLocation("All Zimbabwe");
    setCondition("All");
    setInStockOnly(false);
    setMinPrice("");
    setMaxPrice("");
    setSort("recent");
  }

  return (
    <main className="marketplace">
      <section className="marketplace-heading">
        <p className="marketplace-eyebrow">ACCESS. CHOICE. INCLUSION.</p>
        <h1>Assistive Technology Marketplace</h1>
        <p>
          Explore assistive products, compare options and connect
          with trusted suppliers.
        </p>

        <form
          className="market-search"
          onSubmit={(event) => {
            event.preventDefault();
            setShowSuggestions(false);
          }}
        >
          <span aria-hidden="true">⌕</span>
          <div className="search-input-wrapper">
            <input
              aria-label="Search assistive products"
              aria-autocomplete="list"
              placeholder="Search wheelchairs, hearing aids, walking sticks..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setShowSuggestions(false)}
            />

            {showSuggestions && search.trim() !== "" && (
              <div className="search-suggestions" role="listbox">
                {suggestions.length > 0 ? (
                  suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      role="option"
                      aria-selected={false}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => selectSuggestion(suggestion)}
                    >
                      <span>⌕</span>
                      {suggestion}
                    </button>
                  ))
                ) : (
                  <p className="no-suggestions">No matching products found</p>
                )}
              </div>
            )}
          </div>
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="marketplace-layout">
        <aside className="filters">
          <div className="filter-heading">
            <h2>☷ Filters</h2>
            <button type="button" className="reset" onClick={resetFilters}>
              Reset
            </button>
          </div>

          <label htmlFor="location">Location</label>
          <select
            id="location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          >
            <option>All Zimbabwe</option>
            <option>Harare</option>
            <option>Bulawayo</option>
            <option>Mutare</option>
            <option>Gweru</option>
          </select>

          <h3>Category</h3>
          {categories.slice(1).map((category) => (
            <label className="check-option" key={category}>
              <input
                type="checkbox"
                checked={activeCategory === category}
                onChange={() =>
                  setActiveCategory(
                    activeCategory === category ? "All" : category
                  )
                }
              />
              {category}
            </label>
          ))}

          <h3>Condition</h3>
          {["New", "In Stock"].map((item) => (
            <label className="check-option" key={item}>
              <input
                type="radio"
                name="condition"
                checked={condition === item}
                onChange={() => setCondition(item)}
              />
              {item}
            </label>
          ))}
          <label className="check-option">
            <input
              type="radio"
              name="condition"
              checked={condition === "All"}
              onChange={() => setCondition("All")}
            />
            All conditions
          </label>

          <h3>Price (USD)</h3>
          <div className="price-inputs">
            <input
              type="number"
              min="0"
              placeholder="Min"
              aria-label="Minimum price"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
            />
            <input
              type="number"
              min="0"
              placeholder="Max"
              aria-label="Maximum price"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            />
          </div>

          <label className="check-option stock-option">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => setInStockOnly(event.target.checked)}
            />
            In Stock only
          </label>

          <button
            type="button"
            className="apply-filters"
            onClick={() => {}}
          >
            Filters update automatically
          </button>
        </aside>

        <div className="market-results">
          <div className="category-row">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  activeCategory === category
                    ? "category-chip active"
                    : "category-chip"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="results-toolbar">
            <strong>Showing {filteredProducts.length} products</strong>
            <label>
              Sort by{" "}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="recent">Most Recent</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />
                    <button
                      type="button"
                      className="favorite"
                      aria-label={
                        favorites.includes(product.id)
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                      onClick={() => toggleFavorite(product.id)}
                    >
                      {favorites.includes(product.id) ? "♥" : "♡"}
                    </button>
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-price">
                      ${product.price.toLocaleString("en-US")}
                    </p>

                    <div className="product-meta">
                      <span>⌖ {product.location}</span>
                      <span
                        className={
                          product.status === "New"
                            ? "status new"
                            : "status"
                        }
                      >
                        {product.status}
                      </span>
                    </div>

                    <Link
                      className="details-button"
                      to={`/marketplace/product/${product.id}`}
                    >
                      View Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <h2>No products found</h2>
              <p>Try changing your search or filters.</p>
              <button type="button" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
