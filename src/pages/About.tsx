import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import TiltCard from "@/components/TiltCard";
import ParticleField from "@/components/ParticleField";

const teamMembers = [
  { name: "Pramod Borate", role: "Chairman & Founder Director", desc: "24+ years of leadership. Blockchain Innovator. Marketing Strategist. Web3 Ecosystem Builder.", initials: "PB" },
  { name: "Ashish Kumar Jain", role: "Core Team", desc: "Driving operations and strategic initiatives", initials: "AJ" },
  { name: "Sarthak Nimje", role: "Developer Relations", desc: "Building bridges between MST and developers", initials: "SN" },
  { name: "Ritik Gupta", role: "Head of Business Development", desc: "Expanding partnerships and market reach", initials: "RG" },
  { name: "Prakhar Sharma", role: "Sr. Blockchain Developer", desc: "Core protocol and smart contract development", initials: "PS" },
  { name: "Abhijeet Jadhav", role: "Core Team", desc: "Engineering and product development", initials: "AJ" },
  { name: "Mrinalini K", role: "Core Team", desc: "Operations and ecosystem coordination", initials: "MK" },
];

const milestones = [
  { title: "Company Founded", desc: "MST Blockchain established in Pune, Maharashtra" },
  { title: "Layer 1 Mainnet Launch", desc: "India's first Layer 1 blockchain goes live" },
  { title: "mstscan.com Goes Live", desc: "Block explorer for transparent, real-time tracking" },
  { title: "SafePal Partnership", desc: "MSTC token live on SafePal hardware + Web3 wallet" },
  { title: "Kann Audits Partnership", desc: "Smart contract auditing and security collaboration" },
  { title: "IGNITE 2026", desc: "Internal innovation summit with full team" },
  { title: "SmartTech Asia 2026", desc: "Jio World Convention Centre, BKC Mumbai, Stall SE52" },
  { title: "Decent Den Launched", desc: "World's 1st blockchain reality show goes live" },
  { title: "15+ India Awareness Meets", desc: "Spreading Web3 knowledge across India" },
  { title: "MoU with DYPCOE", desc: "D.Y. Patil College of Engineering, Akurdi, Pune" },
];

const allEvents = [
  { badge: "Past", emoji: "🔥", title: "IGNITE 2026", desc: "Internal innovation summit featuring sessions by Ashish Kumar Jain, Abhijeet Jadhav, Sarthak Nimje, Ritik Gupta, Prakhar Sharma, and Mrinalini K." },
  { badge: "Past", emoji: "📍", title: "SmartTech Asia 2026", desc: "Jio World Convention Centre, BKC Mumbai — April 7–8, 2026, Stall SE52" },
  { badge: "Past", emoji: "🎙️", title: "Pramod Borate — Future Transformation Podcast", desc: "Topic: Tokenized Identity & Credentials on Blockchain — hosted by Kamlesh Nagware (FSV Labs)" },
  { badge: "Past", emoji: "🌿", title: "India's Net-Zero Pathway Round Table", desc: "Jio Convention Centre Mumbai, April 8, 2026, 2:00 PM" },
  { badge: "Past", emoji: "🇮🇳", title: "Innovation Carnival 2026", desc: "India Finnovation Network at SmartTech Asia" },
  { badge: "Past", emoji: "🤝", title: "MoU — D.Y. Patil College of Engineering", desc: "Akurdi, Pune — Signed by Pramod Borate and Principal Dr. Mrs. Malathi P." },
  { badge: "Live", emoji: "🛡️", title: "Kann Audits Partnership", desc: "Enhanced smart contract security and auditing" },
  { badge: "Live", emoji: "🔐", title: "SafePal Partnership", desc: "MSTC live on SafePal hardware + Web3 wallet" },
  { badge: "Live", emoji: "📄", title: "Binance Feature", desc: "MST Roadmap 2026 featured on Binance" },
  { badge: "Live", emoji: "🎮", title: "Decent Den LIVE", desc: "World's 1st Blockchain Reality Show" },
  { badge: "Past", emoji: "🌍", title: "15th Awareness Meet — Heria", desc: "West Bengal" },
  { badge: "Past", emoji: "🌍", title: "13th Awareness Meet — Basti", desc: "Uttar Pradesh" },
];

const newsCards = [
  { cat: "Partnership", date: "2026", title: "MST Roadmap 2026 Featured on Binance", desc: "A major milestone for visibility and credibility." },
  { cat: "Integration", date: "2026", title: "SafePal × MST: MSTC Now Live", desc: "MSTC token on SafePal hardware + Web3 wallet." },
  { cat: "Security", date: "2026", title: "Kann Audits Partnership", desc: "Smart contract security elevated." },
  { cat: "Event", date: "2026", title: "IGNITE 2026 Wraps Up", desc: "MST's internal innovation summit concludes." },
  { cat: "Event", date: "April 2026", title: "SmartTech Asia 2026", desc: "MST at Jio World Convention Centre, Mumbai." },
  { cat: "Education", date: "2026", title: "MoU with DYPCOE Signed", desc: "Empowering the next generation of blockchain builders." },
  { cat: "Entertainment", date: "2026", title: "Decent Den Goes Live", desc: "World's first blockchain reality show." },
  { cat: "Speaking", date: "April 2026", title: "Net-Zero Pathway Round Table", desc: "Pramod Borate at India's sustainability discussion." },
];

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
        <ParticleField />
        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              We Are <span className="text-gradient">MST Blockchain</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Founded in Pune, Maharashtra — building India's Web3 future since day one.
            </p>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="glass-card p-12 text-center animate-float">
              <div className="w-24 h-24 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <span className="font-display font-bold text-3xl text-primary">MST</span>
              </div>
              <p className="text-sm text-muted-foreground">India's 1st Layer 1 Blockchain</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Founding Story + Timeline */}
      <section className="section-padding bg-gradient-dark relative">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
              Our <span className="text-gradient">Journey</span>
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
            {milestones.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.08} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"} mb-10 pl-12 md:pl-0`}>
                  <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
                  <div className={`glass-card p-6 md:w-5/12 ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                    <h4 className="font-display font-semibold text-foreground">{m.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{m.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              The Minds Behind <span className="text-gradient">MST</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12">Leadership driving India's blockchain revolution</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <TiltCard className="p-6 text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="font-display font-bold text-primary">{m.initials}</span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground">{m.name}</h3>
                  <p className="text-xs text-primary font-display mt-1 mb-2">{m.role}</p>
                  <p className="text-xs text-muted-foreground">{m.desc}</p>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Education MoU */}
      <section className="section-padding bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection direction="scale">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 mb-6">
              <span className="text-sm">🎓</span>
              <span className="text-xs font-display text-primary">Official MoU Signed</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Empowering the Next Generation
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              MST Blockchain has officially signed an MoU with D.Y. Patil College of Engineering (DYPCOE), Akurdi, Pune — signed in the presence of Chairman Pramod Borate and Principal Dr. Mrs. Malathi P.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["🔬 Hands-on Workshops", "🏭 Industry Training", "🌍 Real-World Exposure", "🔗 Ecosystem Building"].map((h, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <div className="glass-card p-4 text-sm font-display">{h}</div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Full Events Timeline */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
              Events & <span className="text-gradient">Milestones</span>
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
            {allEvents.map((e, i) => (
              <AnimatedSection key={i} delay={i * 0.06} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"} mb-8 pl-12 md:pl-0`}>
                  <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
                  <div className={`glass-card p-5 md:w-5/12 ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[10px] font-display px-2 py-0.5 rounded-full ${
                        e.badge === "Live" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                      }`}>
                        {e.badge}
                      </span>
                      <span className="text-lg">{e.emoji}</span>
                    </div>
                    <h4 className="font-display font-semibold text-foreground text-sm">{e.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{e.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              Latest <span className="text-gradient">News</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsCards.map((n, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <TiltCard className="p-6 h-full">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-display px-2 py-0.5 rounded-full bg-primary/20 text-primary">{n.cat}</span>
                    <span className="text-[10px] text-muted-foreground">{n.date}</span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{n.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{n.desc}</p>
                  <span className="text-xs text-primary font-display">Read More ↗</span>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <blockquote className="text-2xl md:text-4xl font-display font-light leading-relaxed text-foreground mb-6">
              "Beyond hype — building real infrastructure for trust, identity, and value exchange."
            </blockquote>
            <p className="text-muted-foreground mb-4">
              "The next phase of Web3 won't be driven by hype, but by strong use cases, scalability, and meaningful adoption."
            </p>
            <p className="text-foreground font-display font-semibold">
              — Pramod Borate, Chairman & Founder Director
            </p>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
