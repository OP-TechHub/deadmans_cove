import { useParams, useNavigate } from "react-router";
import { useState } from "react";
import {
  ArrowLeft,
  ShoppingCart,
  Clock,
  Users,
  Package,
  Flame,
  CheckCircle,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import { getProductById, getRelatedProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/ProductCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = getProductById(id || "");
  if (!product) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-accent mb-4" style={{ fontSize: "1.2rem" }}>
            Product not found
          </p>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 border border-accent/40 text-accent rounded-xl tracking-widest uppercase hover:bg-accent/10 transition-all"
            style={{ fontSize: "0.72rem" }}
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const related = getRelatedProducts(product);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const displayName = product.flavor
    ? `${product.name} — ${product.flavor}`
    : product.name;

  return (
    <div className="bg-background min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-6">
        <div className="flex items-center gap-2 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
          <button
            onClick={() => navigate("/")}
            className="hover:text-accent transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            onClick={() => navigate("/products")}
            className="hover:text-accent transition-colors"
          >
            Products
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            onClick={() => navigate(`/products?category=${product.categorySlug}`)}
            className="hover:text-accent transition-colors"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-muted-foreground">
            {product.flavor || product.name}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image */}
          <div className="relative">
            <button
              onClick={() => navigate("/products")}
              className="absolute top-4 left-4 z-10 flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm border border-border rounded-xl text-muted-foreground hover:text-accent hover:border-accent/40 transition-all"
              style={{ fontSize: "0.72rem" }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>

            <div className="rounded-3xl overflow-hidden aspect-square bg-card">
              <ImageWithFallback
                src={product.image}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Badges */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {product.badge && (
                <span className="px-3 py-1.5 bg-accent text-accent-foreground rounded-full tracking-wider uppercase" style={{ fontSize: "0.65rem" }}>
                  {product.badge}
                </span>
              )}
              {product.isNew && (
                <span className="px-3 py-1.5 bg-primary text-white rounded-full tracking-wider uppercase" style={{ fontSize: "0.65rem" }}>
                  New
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-primary tracking-widest uppercase" style={{ fontSize: "0.62rem" }}>
                {product.category}
              </span>
              {product.flavor && (
                <>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-primary tracking-widest uppercase" style={{ fontSize: "0.62rem" }}>
                    {product.flavor}
                  </span>
                </>
              )}
            </div>

            <h1
              className="text-foreground mb-2"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(1.5rem, 3.5vw, 2.2rem)",
                lineHeight: 1.2,
              }}
            >
              {product.flavor || product.name}
            </h1>
            {product.flavor && (
              <p className="text-muted-foreground mb-5" style={{ fontSize: "0.85rem" }}>
                {product.name}
              </p>
            )}

            {/* Tags */}
            <div className="flex gap-2 flex-wrap mb-6">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-card border border-border rounded-full text-muted-foreground capitalize"
                  style={{ fontSize: "0.68rem" }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span
                className="text-accent"
                style={{ fontFamily: "'Cinzel', serif", fontSize: "2.2rem" }}
              >
                ${product.price.toFixed(2)}
              </span>
              <span className="text-muted-foreground" style={{ fontSize: "0.78rem" }}>
                per pack ({product.weight})
              </span>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-8" style={{ fontSize: "0.92rem" }}>
              {product.fullDescription}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-card rounded-2xl border border-border">
              {[
                { icon: Clock, label: "Cook Time", value: product.cookTime },
                { icon: Users, label: "Servings", value: `Serves ${product.servings}` },
                { icon: Package, label: "Weight", value: product.weight },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="text-center">
                  <Icon className="w-5 h-5 text-accent/70 mx-auto mb-2" />
                  <div className="text-muted-foreground mb-1" style={{ fontSize: "0.62rem" }}>
                    {label}
                  </div>
                  <div className="text-foreground" style={{ fontSize: "0.82rem" }}>
                    {value}
                  </div>
                </div>
              ))}
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex gap-4 items-center">
              {/* Qty selector */}
              <div className="flex items-center gap-0 bg-card border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-3.5 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span
                  className="px-5 text-foreground border-x border-border"
                  style={{ fontSize: "1rem" }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-3.5 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl tracking-widest uppercase transition-all duration-300 ${
                  added
                    ? "bg-green-600/20 border border-green-500/40 text-green-400"
                    : "bg-accent text-accent-foreground hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20"
                }`}
                style={{ fontSize: "0.75rem" }}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Delivery note */}
            <div className="mt-5 flex items-center gap-2 text-muted-foreground" style={{ fontSize: "0.72rem" }}>
              <Flame className="w-3.5 h-3.5 text-accent/50" />
              Flash-frozen at peak freshness • Free delivery over $50
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-accent/50" />
              <span className="text-accent tracking-[0.25em] uppercase" style={{ fontSize: "0.65rem" }}>
                More from {product.category}
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
