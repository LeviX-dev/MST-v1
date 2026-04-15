import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import BlockchainNetwork from "@/components/BlockchainNetwork";
import ParticleField from "@/components/ParticleField";
import TickerStrip from "@/components/TickerStrip";
import AnimatedSection from "@/components/AnimatedSection";
import CountUp from "@/components/CountUp";
import TiltCard from "@/components/TiltCard";
import TextScramble from "@/components/TextScramble";

const stats = [
  { value: 5765, suffix: "+", label: "Community Members" },
  { value: 15, suffix: "+", label: "Awareness Meets Across India" },
  { value: 8, suffix: "+", label: "Solution Verticals" },
  { value: 1, prefix: "#", suffix: "", label: "Layer 1 Blockchain in India" },
];

const solutions = [
  { title: "NFTs & Art", desc: "Create, trade and verify digital art on-chain" },
  { title: "Enterprise Apps", desc: "Scalable blockchain infrastructure for business" },
  { title: "Gaming & Web3", desc: "Next-gen gaming with true digital ownership" },
  { title: "Digital Identity", desc: "Tokenized Identity & Credentials on Blockchain" },
  { title: "Supply Chain", desc: "End-to-end transparency and traceability" },
  { title: "DeFi & Smart Contracts", desc: "Decentralized finance built on MST" },
];

const partners = ["SafePal", "Kann Audits", "D.Y. Patil College of Engineering", "Binance", "Krayptoon", "FSV Labs", "India Blockchain Forum"];

const timelineEvents = [
  { emoji: "🔥", title: "IGNITE 2026", desc: "Internal innovation summit with speaker sessions" },
  { emoji: "📍", title: "SmartTech Asia 2026", desc: "Jio World Convention Centre, BKC Mumbai, Stall SE52" },
  { emoji: "🎙️", title: "Pramod Borate Podcast", desc: "Tokenized Identity & Credentials with Kamlesh Nagware (FSV Labs)" },
  { emoji: "🤝", title: "MoU — D.Y. Patil College of Engineering", desc: "Signed by Chairman Pramod Borate and Principal Dr. Mrs. Malathi P." },
  { emoji: "🌍", title: "15th Awareness Meet", desc: "Heria, West Bengal" },
  { emoji: "🛡️", title: "SafePal Partnership", desc: "MSTC live on SafePal hardware + Web3 wallet" },
];

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <BlockchainNetwork />
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] mb-6"
          >
            <TextScramble text="Building the Future" className="block" />
            <span className="text-gradient block mt-2">of Web3</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            India's 1st Layer 1 Blockchain — Secure, Scalable, Sustainable.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/ecosystem" className="glow-button">Explore Ecosystem</Link>
            <a href="https://mstscan.com" target="_blank" rel="noreferrer" className="outline-button">
              Read Whitepaper
            </a>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-16"
          >
            <ArrowDown className="mx-auto text-primary" size={24} />
          </motion.div>
        </div>
      </section>

      {/* Ticker */}
      <TickerStrip />

      {/* Stats */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="stat-card">
                  <div className="text-4xl md:text-5xl text-gradient mb-2">
                    <CountUp end={s.value} prefix={s.prefix} suffix={s.suffix} />
                  </div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.4}>
            <p className="text-center text-muted-foreground mt-8 max-w-2xl mx-auto">
              Powering enterprises, retail, gaming, and Web3 developers across India and beyond.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* What is MST */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-16 text-center">
              What is <span className="text-gradient">MST Blockchain</span>?
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "A Sustainable Layer 1 Platform", desc: "Low-cost transactions with high throughput — designed for real-world scalability." },
              { title: "EVM Compatible Infrastructure", desc: "Deploy existing Solidity contracts with familiar tooling — Hardhat, Truffle, Remix, MetaMask." },
              { title: "Built for India, Ready for the World", desc: "Infrastructure rooted in India's growing Web3 ecosystem, expanding globally." },
              { title: "Consensus That Can't Be Faked", desc: "Nodes validate, secure, and agree — every transaction fast, transparent, and tamper-proof." },
            ].map((p, i) => (
              <AnimatedSection key={i} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
                <TiltCard className="p-8 h-full">
                  <h3 className="text-xl font-display font-semibold mb-3 text-foreground">{p.title}</h3>
                  <p className="text-muted-foreground">{p.desc}</p>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Bento */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 text-center">Solutions</h2>
            <p className="text-muted-foreground text-center mb-12">Building blocks for the decentralized future</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.1} direction={i < 3 ? "up" : "scale"}>
                <TiltCard className={`p-8 group cursor-pointer ${i === 3 ? "md:col-span-2" : ""}`}>
                  <h3 className="text-lg font-display font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
                  <ArrowRight className="text-primary opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Grant */}
      <section className="section-padding bg-gradient-primary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Great ideas deserve the right support.
            </h2>
            <p className="text-muted-foreground mb-8">
              Turn your bold Web3 ideas into real-world solutions. From funding to mentorship and global exposure — we help you build, launch, and scale.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              {["Apply", "Build", "Launch", "Scale"].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-display text-primary font-semibold">
                    {i + 1}
                  </div>
                  <span className="text-sm font-display text-foreground">{step}</span>
                  {i < 3 && <span className="text-muted-foreground">→</span>}
                </div>
              ))}
            </div>
            <Link to="/contact" className="glow-button inline-block">
              Join Developer Grant Program ↗
            </Link>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="glass-card p-10 text-center">
              <div className="text-6xl mb-4">🧑‍💻</div>
              <p className="text-lg font-display text-foreground">Developer Grant Program</p>
              <p className="text-sm text-muted-foreground mt-2">Funding · Mentorship · Global Exposure</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Partners */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-12">
              Trusted by the best in <span className="text-gradient">Web3</span>
            </h2>
          </AnimatedSection>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {partners.map((p, i) => (
              <AnimatedSection key={p} delay={i * 0.08}>
                <div className="glass-card px-6 py-3">
                  <span className="text-sm font-display text-muted-foreground">{p}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
              Events & <span className="text-gradient">Milestones</span>
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
            {timelineEvents.map((e, i) => (
              <AnimatedSection key={i} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"} mb-12 pl-12 md:pl-0`}>
                  <div className="absolute left-2.5 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-border" />
                  <div className={`glass-card p-6 md:w-5/12 ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                    <span className="text-2xl mr-2">{e.emoji}</span>
                    <h4 className="font-display font-semibold text-foreground inline">{e.title}</h4>
                    <p className="text-sm text-muted-foreground mt-2">{e.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Decent Den */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-50" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimatedSection direction="scale">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/20 border border-destructive/30 mb-6">
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <span className="text-xs font-display text-destructive">LIVE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              The World's 1st Blockchain Reality Show
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Where every vote is on-chain and the power belongs to YOU.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://decentden.com/live" target="_blank" rel="noreferrer" className="glow-button">
                Watch Live →
              </a>
              <a href="#" className="outline-button">YouTube Stream ↗</a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Vision */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <blockquote className="text-2xl md:text-3xl font-display font-light leading-relaxed text-foreground mb-6">
              "Beyond the noise — toward becoming real infrastructure for trust, identity, and value exchange."
            </blockquote>
            <p className="text-muted-foreground">
              — <span className="text-foreground font-semibold">Pramod Borate</span>, Chairman & Founder Director, MST Blockchain
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <ParticleField />
        <div className="relative z-10 text-center px-6">
          <AnimatedSection>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Ready to build on <span className="text-gradient">MST</span>?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link to="/contact" className="glow-button">Start Building ↗</Link>
              <a href="https://mstscan.com" target="_blank" rel="noreferrer" className="outline-button">
                Explore Whitepaper
              </a>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
              <span>🔒 Audited by Kann Audits</span>
              <span>💼 EVM Compatible</span>
              <span>🇮🇳 India's Layer 1</span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
