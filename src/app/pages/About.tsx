import { useNavigate } from "react-router";
import { Anchor, Fish, Leaf, Award, Globe, Heart, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const HERO_IMG = "https://images.unsplash.com/photo-1630180840956-03acc0034551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwcm9ja3klMjBvY2VhbiUyMGNvdmUlMjBkcmFtYXRpYyUyMGNvYXN0bGluZXxlbnwxfHx8fDE3NzI2MTYyNjZ8MA&ixlib=rb-4.1.0&q=80&w=1080";
const FISH_IMG = "https://images.unsplash.com/photo-1676300185165-3f543c1fcb72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwZmlzaCUyMGZpbGxldCUyMHBsYXRlJTIwZ291cm1ldHxlbnwxfHx8fDE3NzI2MTYyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080";

const values = [
  {
    icon: Fish,
    title: "Ocean Stewardship",
    desc: "Our barramundi are raised in certified sustainable ocean farms with the lowest ecological footprint possible.",
  },
  {
    icon: Leaf,
    title: "Clean & Natural",
    desc: "No artificial preservatives, no added colouring. Just fish, real ingredients, and honest flavour.",
  },
  {
    icon: Award,
    title: "Culinary Excellence",
    desc: "Every recipe is developed with award-winning chefs from across Asia, Europe and the Pacific.",
  },
  {
    icon: Globe,
    title: "World Flavours",
    desc: "From the Mekong Delta to Nordic fjords — our marinades celebrate the world's great culinary traditions.",
  },
  {
    icon: Heart,
    title: "Community First",
    desc: "A portion of every sale supports coastal fishing communities and ocean conservation projects.",
  },
  {
    icon: Anchor,
    title: "Unwavering Quality",
    desc: "Flash-frozen at the peak of freshness, every product meets the same rigorous standard — every time.",
  },
];

const timeline = [
  {
    year: "2018",
    event: "OceanPick Founded",
    desc: "Established with a vision to revolutionise seafood for the modern kitchen.",
  },
  {
    year: "2020",
    event: "First Barramundi Farm",
    desc: "Launched our first certified sustainable barramundi ocean-farming operation.",
  },
  {
    year: "2022",
    event: "Dead Man's Cove Born",
    desc: "The brand was born — marrying the mystique of the deep ocean with chef-crafted flavours.",
  },
  {
    year: "2024",
    event: "12 Flavour Profiles",
    desc: "Expanded our collection to include marinades, butter patches, battered fillets, kofta and burgers.",
  },
  {
    year: "2026",
    event: "Going Global",
    desc: "Now shipping to over 15 countries — the cove is open to the world.",
  },
];

export default function About() {
  const navigate = useNavigate();

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative pt-40 pb-32 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_IMG}
            alt="Ocean cove"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-10 bg-accent/50" />
            <Anchor className="w-5 h-5 text-accent" />
            <div className="h-px w-10 bg-accent/50" />
          </div>
          <h1
            className="text-foreground mb-6"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(2rem, 6vw, 4rem)",
              lineHeight: 1.15,
            }}
          >
            The Legend of<br />
            <span className="text-accent">Dead Man's Cove</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed" style={{ fontSize: "1rem" }}>
            A brand born from the ocean's depths and a restless pursuit of perfection — the story of OceanPick and the extraordinary fish that started it all.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-accent/50" />
                <span className="text-accent tracking-[0.25em] uppercase" style={{ fontSize: "0.65rem" }}>
                  Our Origin
                </span>
              </div>
              <h2
                className="text-foreground mb-6"
                style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(1.6rem, 3vw, 2.3rem)" }}
              >
                From a Fisherman's Dream<br />to the World's Table
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed" style={{ fontSize: "0.9rem" }}>
                <p>
                  OceanPick Pvt Ltd was founded in 2018 by a team of marine scientists and culinary visionaries united by one conviction: that the ocean's finest fish deserved to be experienced by everyone, not just those with access to premium restaurants or fishing boats.
                </p>
                <p>
                  Barramundi — revered across Asia and the Pacific for its clean, delicate flavour and adaptable flesh — became our fish of choice. Ocean-raised in pristine, certified sustainable farms, our barramundi grows naturally, developing a flavour profile that rivals wild-caught fish.
                </p>
                <p>
                  We named our brand after the legendary Dead Man's Cove — a mythical harbour said to hold the world's most elusive and prized catches. It is a name that speaks of depth, mystery, and the relentless pursuit of the extraordinary.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <ImageWithFallback
                  src={FISH_IMG}
                  alt="Gourmet barramundi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card border border-accent/30 rounded-2xl p-5 max-w-xs">
                <div
                  className="text-accent mb-1"
                  style={{ fontFamily: "'Cinzel', serif", fontSize: "1.8rem" }}
                >
                  8+
                </div>
                <p className="text-muted-foreground" style={{ fontSize: "0.78rem" }}>
                  Years of sustainable ocean farming and culinary craft
                </p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-24">
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-8 bg-accent/50" />
                <span className="text-accent tracking-[0.25em] uppercase" style={{ fontSize: "0.65rem" }}>
                  Our Journey
                </span>
                <div className="h-px w-8 bg-accent/50" />
              </div>
              <h2
                className="text-foreground"
                style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
              >
                Milestones of the Cove
              </h2>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

              <div className="space-y-10">
                {timeline.map((item, i) => (
                  <div
                    key={item.year}
                    className={`flex flex-col md:flex-row items-center gap-6 ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div
                        className="text-accent mb-1"
                        style={{ fontFamily: "'Cinzel', serif", fontSize: "0.8rem" }}
                      >
                        {item.year}
                      </div>
                      <h3 className="text-foreground mb-2" style={{ fontSize: "1rem" }}>
                        {item.event}
                      </h3>
                      <p className="text-muted-foreground" style={{ fontSize: "0.82rem" }}>
                        {item.desc}
                      </p>
                    </div>

                    {/* Dot */}
                    <div className="relative z-10 shrink-0">
                      <div className="w-4 h-4 rounded-full bg-accent ring-4 ring-background ring-offset-0" />
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Values */}
          <div>
            <div className="text-center mb-14">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-8 bg-accent/50" />
                <span className="text-accent tracking-[0.25em] uppercase" style={{ fontSize: "0.65rem" }}>
                  What We Stand For
                </span>
                <div className="h-px w-8 bg-accent/50" />
              </div>
              <h2
                className="text-foreground"
                style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
              >
                Our Values
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((val) => (
                <div
                  key={val.title}
                  className="bg-card border border-border rounded-2xl p-7 hover:border-accent/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl border border-accent/30 flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                    <val.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-foreground mb-3" style={{ fontSize: "0.95rem" }}>
                    {val.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" style={{ fontSize: "0.82rem" }}>
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-card border-t border-accent/10">
        <div className="max-w-2xl mx-auto text-center">
          <Anchor className="w-8 h-8 text-accent/60 mx-auto mb-5" />
          <h2
            className="text-foreground mb-4"
            style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
          >
            Taste the Legend
          </h2>
          <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
            Experience the premium barramundi that has captured the hearts and palates of seafood lovers around the world.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-2 px-10 py-4 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
            style={{ fontSize: "0.75rem" }}
          >
            Shop Now
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
