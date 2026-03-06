import { useNavigate } from "react-router";
import { ShoppingCart, Clock, Users, Flame } from "lucide-react";
import { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const displayName = product.flavor
    ? `${product.name} — ${product.flavor}`
    : product.name;

  return (
    <div
      className={`group relative bg-card border border-border rounded-2xl overflow-hidden cursor-pointer hover:border-accent/50 transition-all duration-400 hover:shadow-xl hover:shadow-accent/5 ${className}`}
      onClick={() => navigate(`/products/${product.id}`)}
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={displayName}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/20 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badge && (
            <span className="px-2.5 py-1 bg-accent text-accent-foreground text-xs tracking-wider uppercase rounded-full" style={{ fontSize: "0.65rem" }}>
              {product.badge}
            </span>
          )}
          {product.isNew && !product.badge && (
            <span className="px-2.5 py-1 bg-primary text-white text-xs tracking-wider uppercase rounded-full" style={{ fontSize: "0.65rem" }}>
              New
            </span>
          )}
        </div>

        {/* Price bubble */}
        <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm border border-accent/30 rounded-lg px-2.5 py-1.5">
          <span className="text-accent" style={{ fontSize: "0.95rem" }}>
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-1">
          <span className="text-primary tracking-widest uppercase" style={{ fontSize: "0.6rem" }}>
            {product.category}
          </span>
        </div>

        <h3 className="text-foreground mb-2 line-clamp-1" style={{ fontSize: "1rem" }}>
          {product.flavor ? product.flavor : product.name}
        </h3>
        {product.flavor && (
          <p className="text-muted-foreground mb-3" style={{ fontSize: "0.75rem" }}>
            {product.name}
          </p>
        )}

        <p className="text-muted-foreground text-sm line-clamp-2 mb-4 leading-relaxed" style={{ fontSize: "0.8rem" }}>
          {product.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-5 text-muted-foreground" style={{ fontSize: "0.7rem" }}>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-accent/60" />
            {product.cookTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-accent/60" />
            Serves {product.servings}
          </span>
          <span className="flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-accent/60" />
            {product.weight}
          </span>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 py-3 border border-3 border-accent rounded-xl text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 group/btn"
          style={{ fontSize: "0.78rem" }}
        >
          <ShoppingCart className="w-4 h-4 transition-transform group-hover/btn:scale-110" />
          <span className="tracking-widest uppercase">Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
