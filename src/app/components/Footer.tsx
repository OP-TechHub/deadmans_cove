import { Link } from "react-router";
import { Anchor, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-accent/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center bg-secondary">
                <Anchor className="w-5 h-5 text-accent" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-accent tracking-[0.15em] uppercase"
                  style={{ fontFamily: "'Cinzel', serif", fontSize: "0.95rem" }}
                >
                  Dead Man's Cove
                </span>
                <span className="text-muted-foreground tracking-widest uppercase mt-0.5" style={{ fontSize: "0.55rem" }}>
                  by OceanPick Pvt Ltd
                </span>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              Premium ocean-raised barramundi, crafted into ready-to-cook masterpieces. From the depths of the sea to your table — in minutes.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 border border-accent/30 rounded-full flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-accent tracking-[0.2em] uppercase mb-5"
              style={{ fontSize: "0.7rem" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "All Products", href: "/products" },
                { label: "Our Story", href: "/about" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-accent tracking-[0.2em] uppercase mb-5"
              style={{ fontSize: "0.7rem" }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span>OceanPick Pvt Ltd<br />Harbour District, Marine Bay</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>+1 (800) BARRA-01</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>hello@deadmenscove.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-xs tracking-wide">
            © 2026 OceanPick Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Shipping Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-muted-foreground hover:text-accent text-xs transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
