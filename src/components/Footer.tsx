import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import mstLogo from "@/assets/mst-logo.svg";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stagger = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer ref={ref} className="border-t border-border/30 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <motion.div
            custom={0}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
          >
            <div className="flex items-center gap-2 mb-4">
              <img src={mstLogo} alt="MST" className="w-8 h-8" />
              <span className="font-display font-bold text-foreground">MST Blockchain</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Building the future of Web3 — secure, scalable, and powered by India's 1st Layer 1 Blockchain.
            </p>
            <div className="flex gap-3">
              {["LinkedIn", "YouTube", "Twitter"].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="px-3 py-1.5 rounded-md text-xs font-display bg-muted text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors"
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div custom={1} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
            <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[{ to: "/", l: "Home" }, { to: "/ecosystem", l: "Ecosystem" }, { to: "/about", l: "About & News" }, { to: "/contact", l: "Contact" }].map((lnk) => (
                <Link key={lnk.to} to={lnk.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {lnk.l}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div custom={2} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
            <h4 className="font-display font-semibold text-foreground mb-4">Solutions</h4>
            <div className="flex flex-col gap-2">
              {["NFTs & Art", "Enterprise Apps", "Gaming & Web3", "Digital Identity", "DeFi", "Developer Grants"].map((s) => (
                <span key={s} className="text-sm text-muted-foreground">{s}</span>
              ))}
            </div>
          </motion.div>

          <motion.div custom={3} initial="hidden" animate={inView ? "visible" : "hidden"} variants={stagger}>
            <h4 className="font-display font-semibold text-foreground mb-4">Info</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Pune, Maharashtra, India</span>
              <a href="https://mstscan.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">mstscan.com</a>
              <span>Privacy Policy</span>
              <Link to="/contact" className="hover:text-primary transition-colors">Careers</Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 MST Blockchain. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-xs text-muted-foreground">Built on MST Mainnet</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
