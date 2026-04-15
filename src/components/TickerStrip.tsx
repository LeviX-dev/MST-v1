const items = [
  "🚀 SafePal Partnership Live",
  "📍 SmartTech Asia 2026, Jio World Convention Centre Mumbai",
  "🔗 MSTC on SafePal Hardware Wallet",
  "📄 Roadmap 2026 featured on Binance",
  "🤝 MoU signed with D.Y. Patil College of Engineering, Akurdi Pune",
  "🛡️ Kann Audits Security Partnership",
  "🌐 mstscan.com Now Live",
  "🔥 IGNITE 2026 Concluded Successfully",
];

export default function TickerStrip() {
  const content = items.join("  ·  ");
  return (
    <div className="ticker-strip border-y border-border/30">
      <div className="animate-marquee inline-block">
        <span className="text-sm font-display text-muted-foreground">
          {content}  ·  {content}
        </span>
      </div>
    </div>
  );
}
