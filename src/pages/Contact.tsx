import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import TiltCard from "@/components/TiltCard";
import CountUp from "@/components/CountUp";
import ParticleField from "@/components/ParticleField";

const joinPaths = [
  {
    icon: "🧑‍💻", title: "Developer",
    desc: "Build on India's most innovative Layer 1 blockchain.",
    highlights: ["EVM Compatible", "Developer Grants", "API Support", "Community", "Launch on Mainnet"],
    cta: "Start Building ↗",
  },
  {
    icon: "🏢", title: "Enterprise",
    desc: "Integrate MST blockchain infrastructure into your business.",
    highlights: ["Supply Chain", "Digital Identity", "Consumer Apps", "Smart Contracts"],
    cta: "Talk to Our Team ↗",
  },
  {
    icon: "🎓", title: "Student / Academic",
    desc: "Learn blockchain hands-on through MST's education partnerships.",
    highlights: ["DYPCOE MoU", "Workshops", "Industry Training", "Real-World Exposure"],
    cta: "Join the Program ↗",
  },
  {
    icon: "🤝", title: "Partner",
    desc: "Strategic partnerships that move the ecosystem forward.",
    highlights: ["SafePal", "Kann Audits", "Binance", "India Blockchain Forum", "FSV Labs"],
    cta: "Partner with MST ↗",
  },
];

const events = [
  { badge: "Past", title: "SmartTech Asia 2026", loc: "Jio World Convention Centre, BKC Mumbai", date: "April 7–8, 2026", desc: "Stall SE52" },
  { badge: "Past", title: "IGNITE 2026", loc: "MST Blockchain HQ", date: "2026", desc: "Internal Innovation Summit" },
  { badge: "Past", title: "India's Net-Zero Pathway", loc: "Jio Convention Centre Mumbai", date: "April 8, 2026", desc: "Round Table at 2:00 PM" },
  { badge: "Past", title: "Innovation Carnival", loc: "India Finnovation Network", date: "2026", desc: "At SmartTech Asia" },
];

const awarenessLocations = ["Pune", "Basti (UP)", "Heria (West Bengal)", "Mumbai", "Delhi", "Bengaluru"];

export default function Contact() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <ParticleField />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
              Let's Build the Future <span className="text-gradient">Together</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Whether you're a developer, an enterprise, a student, or a partner — there's a place for you in the MST ecosystem.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#developer" className="outline-button text-sm">Join as Developer</a>
              <a href="#contact" className="outline-button text-sm">Partner with Us</a>
              <a href="#contact" className="outline-button text-sm">Contact Team</a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 4 Join Paths */}
      <section id="developer" className="section-padding">
        <div className="max-w-6xl mx-auto space-y-8">
          {joinPaths.map((path, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <TiltCard className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <span className="text-4xl block mb-4">{path.icon}</span>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">{path.title}</h3>
                    <p className="text-muted-foreground mb-6">{path.desc}</p>
                    <button className="glow-button text-sm">{path.cta}</button>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {path.highlights.map((h) => (
                      <span key={h} className="glass-card px-4 py-2 text-xs font-display text-foreground">{h}</span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Developer Grant */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              Great Ideas Deserve the Right <span className="text-gradient">Support</span>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-12 mt-12">
            <div className="space-y-4">
              {[
                { icon: "💰", title: "Funding" },
                { icon: "🧠", title: "Mentorship" },
                { icon: "🌍", title: "Global Exposure" },
                { icon: "🚀", title: "Launch Support" },
              ].map((b, i) => (
                <AnimatedSection key={i} delay={i * 0.1} direction="left">
                  <div className="glass-card p-4 flex items-center gap-4">
                    <span className="text-2xl">{b.icon}</span>
                    <span className="font-display font-semibold text-foreground">{b.title}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
            <AnimatedSection direction="right">
              <div className="glass-card p-8">
                <h3 className="font-display font-semibold mb-6 text-foreground">Apply for Grant</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-display text-muted-foreground block mb-1">Your Name</label>
                    <div className="w-full h-10 rounded-md bg-muted/50 border border-border/50" />
                  </div>
                  <div>
                    <label className="text-xs font-display text-muted-foreground block mb-1">Project Name</label>
                    <div className="w-full h-10 rounded-md bg-muted/50 border border-border/50" />
                  </div>
                  <div>
                    <label className="text-xs font-display text-muted-foreground block mb-1">Category</label>
                    <div className="w-full h-10 rounded-md bg-muted/50 border border-border/50" />
                  </div>
                  <div>
                    <label className="text-xs font-display text-muted-foreground block mb-1">Description</label>
                    <div className="w-full h-24 rounded-md bg-muted/50 border border-border/50" />
                  </div>
                  <button className="glow-button w-full text-sm">Submit Application</button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section id="contact" className="section-padding">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <AnimatedSection>
              <h2 className="text-3xl font-display font-bold mb-8">Get in <span className="text-gradient">Touch</span></h2>
            </AnimatedSection>
            <div className="space-y-4">
              {[
                { icon: "📍", text: "Pune, Maharashtra, India" },
                { icon: "🔗", text: "mstscan.com", link: "https://mstscan.com" },
                { icon: "💼", text: "LinkedIn: MST Blockchain (5,765+ followers)" },
                { icon: "📺", text: "YouTube: MST Blockchain" },
                { icon: "🔴", text: "decentden.com", link: "https://decentden.com" },
                { icon: "📄", text: "Binance Roadmap Article" },
              ].map((item, i) => (
                <AnimatedSection key={i} delay={i * 0.08}>
                  <div className="glass-card p-4 flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-sm text-foreground">{item.text}</span>
                    )}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
          <AnimatedSection direction="right">
            <div className="glass-card p-8">
              <h3 className="font-display font-semibold mb-6 text-foreground">Send a Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-display text-muted-foreground block mb-1">Name</label>
                  <div className="w-full h-10 rounded-md bg-muted/50 border border-border/50" />
                </div>
                <div>
                  <label className="text-xs font-display text-muted-foreground block mb-1">Email</label>
                  <div className="w-full h-10 rounded-md bg-muted/50 border border-border/50" />
                </div>
                <div>
                  <label className="text-xs font-display text-muted-foreground block mb-1">Subject</label>
                  <div className="w-full h-10 rounded-md bg-muted/50 border border-border/50" />
                </div>
                <div>
                  <label className="text-xs font-display text-muted-foreground block mb-1">Message</label>
                  <div className="w-full h-28 rounded-md bg-muted/50 border border-border/50" />
                </div>
                <button className="glow-button w-full text-sm">Send Message</button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Events */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-display font-bold text-center mb-12">
              Find Us in the <span className="text-gradient">Real World</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((e, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <TiltCard className="p-6 h-full">
                  <span className={`text-[10px] font-display px-2 py-0.5 rounded-full ${
                    e.badge === "Upcoming" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  }`}>{e.badge}</span>
                  <h3 className="font-display font-semibold text-foreground mt-3">{e.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{e.loc} — {e.date}</p>
                  <p className="text-sm text-muted-foreground mt-2">{e.desc}</p>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* India Map */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-display font-bold mb-4">
              Web3 Awareness Across <span className="text-gradient">India</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              <CountUp end={15} suffix="+" /> awareness & training business meetings in 2026.
            </p>
          </AnimatedSection>
          <div className="flex flex-wrap justify-center gap-4">
            {awarenessLocations.map((loc, i) => (
              <AnimatedSection key={loc} delay={i * 0.1}>
                <div className="glass-card px-6 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-display">{loc}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section-padding bg-gradient-primary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="text-6xl md:text-8xl font-display font-bold text-gradient mb-4">
              <CountUp end={5765} suffix="+" />
            </div>
            <p className="text-lg text-muted-foreground">
              LinkedIn community members following India's Web3 journey.
            </p>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="grid grid-cols-2 gap-4">
              {["IGNITE 2026", "SmartTech Asia", "SafePal Launch", "Decent Den", "Awareness Meets", "DYPCOE MoU"].map((e, i) => (
                <div key={e} className="glass-card p-4 text-center text-xs font-display text-muted-foreground" style={{ transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)` }}>
                  {e}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <ParticleField />
        <div className="relative z-10 text-center px-6">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              The future of Web3 in India is being built <span className="text-gradient">right now</span>.
            </h2>
            <p className="text-xl text-muted-foreground mb-8">Are you in?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/ecosystem" className="glow-button">Join the Ecosystem ↗</Link>
              <a href="https://mstscan.com" target="_blank" rel="noreferrer" className="outline-button">
                Explore mstscan.com ↗
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
