import { useNavigate } from "react-router";
import {
  ChevronDown,
  Star,
  Award,
  Leaf,
  Zap,
  ArrowRight,
  Fish,
  Anchor,
} from "lucide-react";
import { motion } from "motion/react";
import { getFeaturedProducts } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import HERO_BG from "../media/cove.jpg";

const ABOUT_BG =
  "https://images.unsplash.com/photo-1671765409913-4960cdfaf449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwZGFyayUyMGRyYW1hdGljJTIwaGVybyUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcyNjE2MjU5fDA&ixlib=rb-4.1.0&q=80&w=1080";

const features = [
  {
    icon: Fish,
    title: "Ocean-Raised Barramundi",
    desc: "Sustainably farmed in pristine open-ocean waters for superior flavour and texture.",
  },
  {
    icon: Zap,
    title: "Ready in Minutes",
    desc: "Every product goes from packet to plate in under 20 minutes — no prep needed.",
  },
  {
    icon: Leaf,
    title: "Clean Ingredients",
    desc: "No artificial preservatives, no added MSG. Just real flavours, real fish.",
  },
  {
    icon: Award,
    title: "Chef-Crafted Marinades",
    desc: "Developed with award-winning chefs across Asia, Europe and the Pacific.",
  },
];

const stats = [
  { value: "100%", label: "Ocean-Raised" },
  { value: "12+", label: "Flavour Profiles" },
  { value: "20min", label: "Max Cook Time" },
  { value: "0", label: "Artificial Additives" },
];

export default function Home() {
  const navigate = useNavigate();
  const featured = getFeaturedProducts();

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_BG}
            alt="Ocean cove background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-background/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060a12]/70 via-transparent to-[#060a12]/70" />
        </div>

        {/* Animated wave lines */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
          <svg
            viewBox="0 0 1440 100"
            className="w-full text-accent"
            preserveAspectRatio="none"
          >
            <path
              d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <div className="h-px w-12 bg-accent/60" />
            <span
              className="text-accent tracking-[0.3em] uppercase"
              style={{ fontSize: "0.7rem" }}
            >
              Premium Ready-to-Cook Seafood
            </span>
            <div className="h-px w-12 bg-accent/60" />
          </motion.div>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1
              className="text-foreground mb-4 leading-none tracking-[0.08em] uppercase"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(2.5rem, 8vw, 6rem)",
              }}
            >
              Dead man's
              <br />
              <span className="text-accent">Cove</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="h-px w-24 bg-accent mx-auto mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-card max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontSize: "1.05rem" }}
          >
            From the depths of pristine ocean waters to your
            kitchen table — premium barramundi transformed by
            world-class flavours, ready in minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => navigate("/products")}
              className="px-8 py-4 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30 hover:-translate-y-0.5"
              style={{ fontSize: "0.75rem" }}
            >
              Explore Products
            </button>
            <button
              onClick={() => navigate("/about")}
              className="px-8 py-4 border border-accent bg-accent/20 text-card rounded-xl tracking-widest uppercase hover:bg-accent/10 transition-all duration-300"
              style={{ fontSize: "0.75rem" }}
            >
              Our Story
            </button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span
            className="text-accent/50 tracking-widest uppercase"
            style={{ fontSize: "0.55rem" }}
          >
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-accent/50" />
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-secondary border-y border-accent/15">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-accent mb-1"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "1.8rem",
                }}
              >
                {stat.value}
              </div>
              <div
                className="text-muted-foreground tracking-widest uppercase"
                style={{ fontSize: "0.62rem" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent/50" />
              <span
                className="text-accent tracking-[0.25em] uppercase"
                style={{ fontSize: "0.65rem" }}
              >
                Featured Selection
              </span>
              <div className="h-px w-8 bg-accent/50" />
            </div>
            <h2
              className="text-foreground mb-4"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              }}
            >
              Catch of the Season
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
              Our chef's most celebrated ready-to-cook
              barramundi preparations — each one a voyage of
              flavour.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => navigate("/products")}
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-accent/40 text-accent rounded-xl tracking-widest uppercase hover:bg-accent/10 transition-all duration-300"
              style={{ fontSize: "0.72rem" }}
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent/50" />
              <span
                className="text-accent tracking-[0.25em] uppercase"
                style={{ fontSize: "0.65rem" }}
              >
                Why Choose Us
              </span>
              <div className="h-px w-8 bg-accent/50" />
            </div>
            <h2
              className="text-foreground"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              }}
            >
              The Deadmen's Cove Promise
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="bg-card border border-border rounded-2xl p-7 hover:border-accent/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl border border-accent/30 flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                  <feat.icon className="w-6 h-6 text-accent" />
                </div>
                <h3
                  className="text-foreground mb-3"
                  style={{ fontSize: "0.95rem" }}
                >
                  {feat.title}
                </h3>
                <p
                  className="text-muted-foreground text-sm leading-relaxed"
                  style={{ fontSize: "0.82rem" }}
                >
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Banner */}
      <section className="relative py-28 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={ABOUT_BG}
            alt="Seafood background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <Anchor className="w-10 h-10 text-accent mx-auto mb-6 opacity-80" />
          <h2
            className="text-foreground mb-6 leading-tight"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
            }}
          >
            Born from the Ocean.
            <br />
            Built for Your Kitchen.
          </h2>
          <p
            className="text-muted-foreground leading-relaxed mb-8 max-w-xl mx-auto"
            style={{ fontSize: "0.95rem" }}
          >
            OceanPick Pvt Ltd was founded on a singular mission
            — to bring the ocean's finest barramundi to everyday
            tables without compromise. Every cut, every
            marinade, every product bearing the Deadmen's Cove
            name is a testament to that promise.
          </p>
          <button
            onClick={() => navigate("/about")}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all duration-300"
            style={{ fontSize: "0.72rem" }}
          >
            Read Our Story
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-accent/50" />
              <span
                className="text-accent tracking-[0.25em] uppercase"
                style={{ fontSize: "0.65rem" }}
              >
                What People Say
              </span>
              <div className="h-px w-8 bg-accent/50" />
            </div>
            <h2
              className="text-foreground"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              }}
            >
              Voices from the Cove
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah M.",
                role: "Home Cook",
                review:
                  "The Japanese Classic marinade is absolutely divine — better than most restaurants I've been to. I always keep a packet in the freezer.",
                stars: 5,
              },
              {
                name: "Chef Daniel R.",
                role: "Executive Chef",
                review:
                  "As a professional, I'm picky about ready-made products. Deadmen's Cove is the rare exception — the quality and flavour complexity is remarkable.",
                stars: 5,
              },
              {
                name: "Priya K.",
                role: "Food Blogger",
                review:
                  "Nordic and Mekong Delta are my top picks. The fish is incredibly fresh even frozen, and cooks beautifully every time.",
                stars: 5,
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-card border border-border rounded-2xl p-7"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.stars }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-accent text-accent"
                      />
                    ),
                  )}
                </div>
                <p
                  className="text-muted-foreground text-sm leading-relaxed mb-6 italic"
                  style={{ fontSize: "0.85rem" }}
                >
                  "{t.review}"
                </p>
                <div>
                  <div
                    className="text-foreground"
                    style={{ fontSize: "0.9rem" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-muted-foreground"
                    style={{ fontSize: "0.72rem" }}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-card border-t border-accent/10">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="text-foreground mb-4"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            Ready to Set Sail?
          </h2>
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            Explore our full range of premium ready-to-cook
            barramundi products and discover your new favourite
            flavour.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="px-10 py-4 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
            style={{ fontSize: "0.75rem" }}
          >
            Shop All Products
          </button>
        </div>
      </section>
    </div>
  );
}
