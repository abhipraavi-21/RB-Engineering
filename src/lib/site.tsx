import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, MoveUpRight, X } from "lucide-react";
import { useState } from "react";

export const products = [
  ["Mild Steel", "Reliable general-purpose electrodes for structural and fabrication work.", "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85"],
  ["Stainless Steel", "Clean, dependable joining for corrosion-conscious applications.", "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85"],
  ["Low Hydrogen", "Designed for demanding weld integrity and controlled applications.", "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=85"],
  ["Hard Facing", "Durability-focused solutions for high-wear environments.", "/images/rb-welding.jpg"],
] as const;

export const industries = [
  ["Construction & Infrastructure", "Built for the structures that move the world.", "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85"],
  ["Steel Fabrication", "Precision joining for demanding fabrication.", "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=85"],
  ["Heavy Engineering", "Dependable performance under pressure.", "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=85"],
  ["Automotive", "Consistent welds for a moving industry.", "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=85"],
  ["Mining & Cement", "Made for high-wear environments.", "/images/rb-welding.jpg"],
  ["Industrial Maintenance", "Solutions that keep work moving.", "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=85"],
] as const;

export function Logo() { return <Link to="/" className="logo"><span className="logo-mark">RB</span><span className="logo-type">ENGINEERING<small>WELDING ELECTRODES</small></span></Link>; }

export function SiteHeader() { const [open, setOpen] = useState(false); const links = [["Home", "/"], ["About", "/about"], ["Products", "/products"], ["Industries", "/industries"], ["Quality", "/quality"], ["Infrastructure", "/infrastructure"], ["Gallery", "/gallery"]] as const; return <header className="site-header header-solid"><Logo /><nav className="desktop-nav">{links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav><Link to="/contact" className="header-cta">Request a quote <MoveUpRight /></Link><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>{open && <nav className="mobile-nav">{[...links, ["Contact", "/contact"] as const].map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}</header>; }

export function SiteFooter() { return <footer><div className="footer-top"><Logo /><p>Reliable welding electrode solutions<br />for the work that matters.</p><div className="footer-nav"><Link to="/products">Products</Link><Link to="/quality">Quality</Link><Link to="/industries">Industries</Link><Link to="/contact">Contact</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RB Engineering. All rights reserved.</span><span>Pune, Maharashtra, India</span><Link to="/">Back to top ↑</Link></div></footer>; }

export function Page({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: React.ReactNode }) { return <div className="site-shell"><SiteHeader /><main className="inner-page"><section className="page-hero"><div className="section-kicker">{eyebrow}</div><h1>{title}</h1>{intro && <p>{intro}</p>}</section>{children}</main><SiteFooter /></div>; }

export function CTA() { return <section className="page-cta"><div><div className="section-kicker">Start a conversation</div><h2>Let's build something <em>stronger.</em></h2></div><Link className="button button-orange" to="/contact">Request an enquiry <ArrowRight /></Link></section>; }
