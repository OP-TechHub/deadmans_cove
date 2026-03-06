import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, CATEGORIES } from "../data/products";
import { ProductCard } from "../components/ProductCard";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const activeCategory = searchParams.get("category") || "all";

  const setCategory = (slug: string) => {
    if (slug === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filtered = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "all") {
      result = result.filter((p) => p.categorySlug === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.flavor && p.flavor.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))
      );
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) =>
          (a.flavor || a.name).localeCompare(b.flavor || b.name)
        );
        break;
    }

    return result;
  }, [activeCategory, search, sortBy]);

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.slug === activeCategory)?.name || "All Products";

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <div className="relative pt-36 pb-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
        {/* Decorative anchor */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
          <span style={{ fontSize: "30rem" }}>⚓</span>
        </div>
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent/50" />
            <span className="text-accent tracking-[0.25em] uppercase" style={{ fontSize: "0.65rem" }}>
              Dead Man's Cove
            </span>
            <div className="h-px w-8 bg-accent/50" />
          </div>
          <h1
            className="text-foreground mb-4"
            style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
          >
            Our Collection
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Premium ocean-raised barramundi — marinated, buttered, battered and crafted into
            extraordinary ready-to-cook masterpieces.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        {/* Search + Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products, flavours…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card border border-border rounded-xl pl-11 pr-10 py-3.5 text-foreground placeholder:text-muted-foreground outline-none focus:border-accent/50 transition-colors"
              style={{ fontSize: "0.85rem" }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="relative">
            <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-card border border-border rounded-xl pl-11 pr-6 py-3.5 text-foreground outline-none focus:border-accent/50 transition-colors appearance-none cursor-pointer"
              style={{ fontSize: "0.85rem" }}
            >
              <option value="default">Default Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 flex-wrap mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setCategory(cat.slug)}
              className={`px-4 py-2.5 rounded-xl border transition-all duration-200 tracking-wide ${
                activeCategory === cat.slug
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-accent"
              }`}
              style={{ fontSize: "0.75rem" }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between mb-7">
          <div>
            <h2 className="text-foreground" style={{ fontSize: "1.05rem" }}>
              {activeCategoryLabel}
            </h2>
            <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
            </p>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-accent/20 text-8xl mb-6">🐟</div>
            <h3 className="text-foreground mb-2" style={{ fontSize: "1.1rem" }}>
              No products found
            </h3>
            <p className="text-muted-foreground text-sm">
              Try adjusting your search or filter.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
              className="mt-6 px-6 py-2.5 border border-accent/40 text-accent rounded-xl tracking-widest uppercase hover:bg-accent/10 transition-all"
              style={{ fontSize: "0.72rem" }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
