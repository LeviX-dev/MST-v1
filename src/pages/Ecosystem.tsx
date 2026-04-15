import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import AnimatedSection from "@/components/AnimatedSection";
import TiltCard from "@/components/TiltCard";
import CountUp from "@/components/CountUp";
import ParticleField from "@/components/ParticleField";

const ecosystemRoles = [
  { icon: "🔗", title: "Validators", desc: "Secure the network and earn rewards", color: "text-primary" },
  { icon: "💻", title: "Developers", desc: "Build dApps with familiar EVM tooling", color: "text-accent" },
  { icon: "📱", title: "dApps", desc: "Decentralized applications for every use case", color: "text-foreground" },
  { icon: "🏢", title: "Enterprises", desc: "Blockchain infrastructure for business", color: "text-primary" },
  { icon: "🪙", title: "Token Holders", desc: "Participate in governance and staking", color: "text-accent" },
];

const devBenefits = [
  { icon: "💰", title: "Funding", desc: "Get grants to build your Web3 project" },
  { icon: "🧠", title: "Mentorship", desc: "Learn from industry-leading experts" },
  { icon: "🌍", title: "Global Exposure", desc: "Showcase at SmartTech Asia, Binance" },
  { icon: "🚀", title: "Launch Support", desc: "Full support from prototype to mainnet" },
];

const evmComparison = [
  { feature: "Transaction Cost", mst: "< $0.001", eth: "$2-50+" },
  { feature: "Speed (TPS)", mst: "10,000+", eth: "15-30" },
  { feature: "EVM Compatible", mst: "✅", eth: "✅" },
  { feature: "Sustainability", mst: "Low Energy", eth: "Improving" },
  { feature: "India Infrastructure", mst: "✅ Native", eth: "❌" },
];

const awarenessLocations = [
  "Pune", "Basti (Uttar Pradesh)", "Heria (West Bengal)", "Mumbai", "Delhi", "Bengaluru",
];

export default function Ecosystem() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <ParticleField />
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <AnimatedSection>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              An Ecosystem Built for the{" "}
              <span className="text-gradient">Future of Decentralized Technology</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From validators to developers, enterprises to token holders — everyone plays a role.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Ecosystem Roles */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              The MST <span className="text-gradient">Solar System</span>
            </h2>
            <p className="text-center text-muted-foreground mb-16">Every participant powers the network</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {ecosystemRoles.map((role, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <TiltCard className="p-6 text-center h-full">
                  <div className="text-4xl mb-4">{role.icon}</div>
                  <h3 className={`font-display font-semibold mb-2 ${role.color}`}>{role.title}</h3>
                  <p className="text-sm text-muted-foreground">{role.desc}</p>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Consensus */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
              Consensus That <span className="text-gradient">Can't Be Faked</span>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Transaction Initiated", desc: "A user submits a transaction to the network", icon: "💳" },
              { step: "02", title: "Nodes Validate", desc: "Multiple validator nodes verify and confirm", icon: "🔍" },
              { step: "03", title: "Block Confirmed", desc: "Transaction is sealed into the blockchain", icon: "✅" },
            ].map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.2}>
                <div className="glass-card p-8 text-center relative">
                  <div className="text-4xl mb-4">{s.icon}</div>
                  <div className="text-xs font-mono text-primary mb-2">{s.step}</div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 text-primary text-2xl">→</div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Grants */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <AnimatedSection direction="left">
            <div className="sticky top-32">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Great ideas deserve the right support.
              </h2>
              <p className="text-muted-foreground mb-8">
                The Developer Grant Program offers everything you need to go from idea to mainnet.
              </p>
              <Link to="/contact" className="glow-button inline-block">Apply for Grant ↗</Link>
            </div>
          </AnimatedSection>
          <div className="space-y-4">
            {devBenefits.map((b, i) => (
              <AnimatedSection key={i} delay={i * 0.15} direction="right">
                <div className="glass-card p-6 flex gap-4 items-start border-l-2 border-l-primary/50">
                  <span className="text-2xl">{b.icon}</span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">{b.title}</h3>
                    <p className="text-sm text-muted-foreground">{b.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* EVM Compatibility */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              <span className="text-gradient">EVM Compatible</span> Infrastructure
            </h2>
            <p className="text-center text-muted-foreground mb-12">Deploy Solidity smart contracts with tools you already know</p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="glass-card overflow-hidden">
              <div className="p-4 border-b border-border/30 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-accent/40" />
                <div className="w-3 h-3 rounded-full bg-primary/40" />
                <span className="text-xs font-mono text-muted-foreground ml-4">contract.sol</span>
              </div>
              <pre className="p-6 font-mono text-sm text-primary/80 overflow-x-auto">
{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MSTToken {
    string public name = "MST Coin";
    string public symbol = "MSTC";
    uint256 public totalSupply;
    
    mapping(address => uint256) public balanceOf;
    
    constructor(uint256 _supply) {
        totalSupply = _supply;
        balanceOf[msg.sender] = _supply;
    }
}`}
              </pre>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mt-8 glass-card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/30">
                    <th className="p-4 text-left text-sm font-display text-muted-foreground">Feature</th>
                    <th className="p-4 text-left text-sm font-display text-primary">MST Blockchain</th>
                    <th className="p-4 text-left text-sm font-display text-muted-foreground">Ethereum</th>
                  </tr>
                </thead>
                <tbody>
                  {evmComparison.map((row, i) => (
                    <tr key={i} className="border-b border-border/20">
                      <td className="p-4 text-sm text-foreground">{row.feature}</td>
                      <td className="p-4 text-sm font-semibold text-primary">{row.mst}</td>
                      <td className="p-4 text-sm text-muted-foreground">{row.eth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* mstscan.com */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="glass-card overflow-hidden">
              <div className="p-4 border-b border-border/30 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm font-mono text-muted-foreground">mstscan.com</span>
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Track every transaction in <span className="text-gradient">real time</span>
                </h3>
                <div className="flex flex-wrap justify-center gap-4 mb-6">
                  <span className="glass-card px-4 py-2 text-xs font-display">🔍 Search any transaction</span>
                  <span className="glass-card px-4 py-2 text-xs font-display">📦 Live block feed</span>
                  <span className="glass-card px-4 py-2 text-xs font-display">🗳️ Validator activity</span>
                </div>
                <a href="https://mstscan.com" target="_blank" rel="noreferrer" className="glow-button inline-block">
                  Visit mstscan.com ↗
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SafePal */}
      <section className="section-padding bg-gradient-primary">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="glass-card p-12 text-center animate-float">
              <div className="text-6xl mb-4">📱</div>
              <p className="font-display text-lg text-foreground">SafePal Wallet</p>
              <p className="font-mono text-2xl text-primary mt-2">MSTC</p>
              <p className="text-sm text-muted-foreground mt-1">Balance: 12,450.00</p>
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 mb-4">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-xs font-display text-primary">Live Now</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Your MSTC. Your Control.
            </h2>
            <div className="space-y-4 mb-8">
              {["SafePal Hardware Wallet", "SafePal Web3 Wallet", "Stronger security + seamless usability"].map((f, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-foreground">{f}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
            <a href="#" className="glow-button inline-block">Get SafePal Wallet ↗</a>
          </AnimatedSection>
        </div>
      </section>

      {/* Decent Den */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimatedSection direction="scale">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-destructive/20 border border-destructive/30 mb-6">
              <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
              <span className="text-xs font-display text-destructive">LIVE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              The World's First Blockchain Reality Show
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Where blockchain creators battle for the throne. Every vote is on-chain.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://decentden.com" target="_blank" rel="noreferrer" className="glow-button">Watch Live ↗</a>
              <a href="#" className="outline-button">YouTube ↗</a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* India Map */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Taking Web3 to Every Corner of <span className="text-gradient">India</span>
            </h2>
            <p className="text-muted-foreground mb-12">
              <CountUp end={15} suffix="+" /> awareness & training business meetings conducted across India in 2026.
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

      {/* 3 Path CTA */}
      <section className="section-padding bg-gradient-dark">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              Join the <span className="text-gradient">Ecosystem</span>
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: "🧑‍💻", title: "Developer", desc: "Build dApps, earn grants, deploy smart contracts", cta: "Start Building ↗" },
              { icon: "🏢", title: "Enterprise", desc: "Integrate MST infrastructure into your business", cta: "Talk to Our Team ↗" },
              { icon: "🪙", title: "Token Holder", desc: "Hold MSTC, participate in governance", cta: "Learn More ↗" },
            ].map((path, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <TiltCard className="p-8 text-center h-full border-t-2 border-t-primary/50">
                  <div className="text-4xl mb-4">{path.icon}</div>
                  <h3 className="font-display font-semibold text-xl mb-3 text-foreground">{path.title}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{path.desc}</p>
                  <Link to="/contact" className="text-primary text-sm font-display hover:underline">{path.cta}</Link>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
