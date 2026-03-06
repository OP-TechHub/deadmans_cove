import { useNavigate } from "react-router";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, ArrowRight, Package } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart();

  const SHIPPING_THRESHOLD = 50;
  const SHIPPING_COST = 5.99;
  const shipping = totalPrice >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const grandTotal = totalPrice + shipping;

  if (items.length === 0) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 rounded-full border-2 border-border flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-9 h-9 text-muted-foreground" />
          </div>
          <h2
            className="text-foreground mb-3"
            style={{ fontFamily: "'Cinzel', serif", fontSize: "1.5rem" }}
          >
            Your Cart is Empty
          </h2>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            The cove awaits. Discover our premium ready-to-cook barramundi collection and fill your cart with extraordinary flavours.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all"
            style={{ fontSize: "0.72rem" }}
          >
            Explore Products
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 pt-28 pb-10">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={() => navigate("/products")}
            className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
            style={{ fontSize: "0.78rem" }}
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </button>
        </div>
        <h1
          className="text-foreground"
          style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
        >
          Your Cart
        </h1>
        <p className="text-muted-foreground" style={{ fontSize: "0.78rem" }}>
          {totalItems} item{totalItems !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Shipping banner */}
            {totalPrice < SHIPPING_THRESHOLD && (
              <div className="bg-secondary border border-accent/20 rounded-2xl p-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-accent shrink-0" />
                <p className="text-muted-foreground" style={{ fontSize: "0.82rem" }}>
                  Add{" "}
                  <span className="text-accent">
                    ${(SHIPPING_THRESHOLD - totalPrice).toFixed(2)}
                  </span>{" "}
                  more to your order for free shipping.
                </p>
              </div>
            )}
            {totalPrice >= SHIPPING_THRESHOLD && (
              <div className="bg-green-900/20 border border-green-500/20 rounded-2xl p-4 flex items-center gap-3">
                <Package className="w-5 h-5 text-green-400 shrink-0" />
                <p className="text-green-400" style={{ fontSize: "0.82rem" }}>
                  🎉 You've unlocked free shipping!
                </p>
              </div>
            )}

            {items.map((item) => {
              const displayName = item.product.flavor
                ? `${item.product.name} — ${item.product.flavor}`
                : item.product.name;

              return (
                <div
                  key={item.product.id}
                  className="bg-card border border-border rounded-2xl p-5 flex gap-5 group hover:border-accent/20 transition-all"
                >
                  {/* Image */}
                  <div
                    className="w-24 h-24 rounded-xl overflow-hidden shrink-0 cursor-pointer"
                    onClick={() => navigate(`/products/${item.product.id}`)}
                  >
                    <ImageWithFallback
                      src={item.product.image}
                      alt={displayName}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <span className="text-primary tracking-widest uppercase block mb-1" style={{ fontSize: "0.6rem" }}>
                          {item.product.category}
                        </span>
                        <h3
                          className="text-foreground truncate cursor-pointer hover:text-accent transition-colors"
                          style={{ fontSize: "0.95rem" }}
                          onClick={() => navigate(`/products/${item.product.id}`)}
                        >
                          {item.product.flavor || item.product.name}
                        </h3>
                        <p className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>
                          {item.product.weight}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-muted-foreground hover:text-red-400 transition-colors shrink-0 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Qty */}
                      <div className="flex items-center gap-0 bg-background border border-border rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="px-3 py-2 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span
                          className="px-4 text-foreground border-x border-border"
                          style={{ fontSize: "0.88rem" }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="px-3 py-2 text-muted-foreground hover:text-accent hover:bg-accent/10 transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Item total */}
                      <span
                        className="text-accent"
                        style={{ fontFamily: "'Cinzel', serif", fontSize: "1.05rem" }}
                      >
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Clear cart */}
            <div className="flex justify-end pt-2">
              <button
                onClick={clearCart}
                className="text-muted-foreground hover:text-red-400 transition-colors flex items-center gap-1.5"
                style={{ fontSize: "0.72rem" }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All Items
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-28">
              <h2 className="text-foreground mb-6" style={{ fontSize: "1.05rem" }}>
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})
                  </span>
                  <span className="text-foreground">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={shipping === 0 ? "text-green-400" : "text-foreground"}>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax (est.)</span>
                  <span className="text-foreground">${(grandTotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-border pt-5 mb-6">
                <div className="flex justify-between">
                  <span className="text-foreground">Total</span>
                  <span
                    className="text-accent"
                    style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem" }}
                  >
                    ${(grandTotal * 1.08).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Promo code */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 bg-background border border-border rounded-xl px-4 py-2.5 text-foreground placeholder:text-muted-foreground outline-none focus:border-accent/40 transition-colors"
                    style={{ fontSize: "0.82rem" }}
                  />
                  <button className="px-4 py-2.5 border border-accent/40 text-accent rounded-xl hover:bg-accent/10 transition-all" style={{ fontSize: "0.72rem" }}>
                    Apply
                  </button>
                </div>
              </div>

              <button className="w-full py-4 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 mb-3" style={{ fontSize: "0.75rem" }}>
                Proceed to Checkout
              </button>
              <button
                onClick={() => navigate("/products")}
                className="w-full py-3 border border-border text-muted-foreground rounded-xl tracking-widest uppercase hover:border-accent/30 hover:text-accent transition-all"
                style={{ fontSize: "0.72rem" }}
              >
                Continue Shopping
              </button>

              <div className="mt-5 space-y-2">
                {["Secure checkout", "Free returns within 14 days", "Flash-frozen freshness guaranteed"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-muted-foreground" style={{ fontSize: "0.7rem" }}>
                    <span className="text-accent/60">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
