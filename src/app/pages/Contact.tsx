import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, Anchor, CheckCircle } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="relative pt-36 pb-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent/50" />
            <Anchor className="w-4 h-4 text-accent" />
            <div className="h-px w-8 bg-accent/50" />
          </div>
          <h1
            className="text-foreground mb-4"
            style={{ fontFamily: "'Cinzel', serif", fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
          >
            Get in Touch
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Questions about our products? Want to become a stockist? Or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info cards */}
          <div className="space-y-4">
            {[
              {
                icon: Mail,
                title: "Email Us",
                info: "hello@deadmenscove.com",
                sub: "We reply within 24 hours",
              },
              {
                icon: Phone,
                title: "Call Us",
                info: "+1 (800) BARRA-01",
                sub: "Mon–Fri, 9am–6pm",
              },
              {
                icon: MapPin,
                title: "Visit Us",
                info: "OceanPick Pvt Ltd\nHarbour District, Marine Bay",
                sub: "By appointment only",
              },
              {
                icon: Clock,
                title: "Business Hours",
                info: "Monday – Friday",
                sub: "9:00 AM – 6:00 PM",
              },
            ].map(({ icon: Icon, title, info, sub }) => (
              <div
                key={title}
                className="bg-card border border-border rounded-2xl p-5 flex gap-4 hover:border-accent/30 transition-all"
              >
                <div className="w-10 h-10 rounded-xl border border-accent/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="text-foreground mb-1" style={{ fontSize: "0.88rem" }}>
                    {title}
                  </h3>
                  <p className="text-muted-foreground whitespace-pre-line" style={{ fontSize: "0.8rem" }}>
                    {info}
                  </p>
                  <p className="text-muted-foreground" style={{ fontSize: "0.72rem" }}>
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full border-2 border-green-500/40 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <h3
                    className="text-foreground mb-3"
                    style={{ fontFamily: "'Cinzel', serif", fontSize: "1.3rem" }}
                  >
                    Message Received
                  </h3>
                  <p className="text-muted-foreground max-w-sm mx-auto" style={{ fontSize: "0.88rem" }}>
                    Thank you for reaching out. Our crew will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-8 px-6 py-3 border border-accent/40 text-accent rounded-xl tracking-widest uppercase hover:bg-accent/10 transition-all"
                    style={{ fontSize: "0.72rem" }}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-foreground mb-7" style={{ fontSize: "1.1rem" }}>
                    Send us a Message
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-muted-foreground mb-2" style={{ fontSize: "0.72rem" }}>
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          required
                          placeholder="Your name"
                          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-accent/50 transition-colors"
                          style={{ fontSize: "0.85rem" }}
                        />
                      </div>
                      <div>
                        <label className="block text-muted-foreground mb-2" style={{ fontSize: "0.72rem" }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          required
                          placeholder="your@email.com"
                          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-accent/50 transition-colors"
                          style={{ fontSize: "0.85rem" }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "0.72rem" }}>
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground outline-none focus:border-accent/50 transition-colors appearance-none cursor-pointer"
                        style={{ fontSize: "0.85rem" }}
                      >
                        <option value="">Select a subject…</option>
                        <option value="order">Order Enquiry</option>
                        <option value="product">Product Question</option>
                        <option value="stockist">Become a Stockist</option>
                        <option value="wholesale">Wholesale Enquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-muted-foreground mb-2" style={{ fontSize: "0.72rem" }}>
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us how we can help…"
                        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground outline-none focus:border-accent/50 transition-colors resize-none"
                        style={{ fontSize: "0.85rem" }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-4 bg-accent text-accent-foreground rounded-xl tracking-widest uppercase hover:bg-accent/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
                      style={{ fontSize: "0.75rem" }}
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
