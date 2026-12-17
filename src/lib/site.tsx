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

export function WhatsAppButton() { return <a className="whatsapp-float" href="https://wa.me/910000000000?text=Hello%20RB%20Engineering%2C%20I%27d%20like%20to%20know%20more%20about%20your%20welding%20electrodes." target="_blank" rel="noreferrer" aria-label="Chat with RB Engineering on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.3ZM12.1 21.6c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.9 1 1-3.8-.2-.4a9.7 9.7 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.5-4.4 9.9-9.9 9.9Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.8-3.4-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1-1.1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6 1.9.8 2.7.9 3.7.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.3-.3-.4-.6-.5Z"/></svg><span>Chat with us</span></a>; }

export function SiteHeader() { const [open, setOpen] = useState(false); const links = [["Home", "/"], ["About", "/about"], ["Products", "/products"], ["Industries", "/industries"], ["Quality", "/quality"], ["Infrastructure", "/infrastructure"], ["Gallery", "/gallery"]] as const; return <header className="site-header header-solid"><Logo /><nav className="desktop-nav">{links.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}</nav><Link to="/contact" className="header-cta">Request a quote <MoveUpRight /></Link><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>{open && <nav className="mobile-nav">{[...links, ["Contact", "/contact"] as const].map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}</header>; }

export function SiteFooter() { return <><footer><div className="footer-top"><Logo /><p>Reliable welding electrode solutions<br />for the work that matters.</p><div className="footer-nav"><Link to="/products">Products</Link><Link to="/quality">Quality</Link><Link to="/industries">Industries</Link><Link to="/contact">Contact</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} RB Engineering. All rights reserved.</span><span>Pune, Maharashtra, India</span><Link to="/">Back to top ↑</Link></div></footer><a className="whatsapp-float" href="https://wa.me/910000000000?text=Hello%20RB%20Engineering%2C%20I%27d%20like%20to%20know%20more%20about%20your%20welding%20electrodes." target="_blank" rel="noreferrer" aria-label="Chat with RB Engineering on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.5 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.5-8.3ZM12.1 21.6c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.9 1 1-3.8-.2-.4a9.7 9.7 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.5-4.4 9.9-9.9 9.9Zm5.4-7.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-1.6-.8-2.7-1.5-3.8-3.4-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1-1.1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.6 1.9.8 2.7.9 3.7.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.3-.3-.4-.6-.5Z"/></svg><span>Chat with us</span></a></>; }

export function Page({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children: React.ReactNode }) { return <div className="site-shell"><SiteHeader /><main className="inner-page"><section className="page-hero"><div className="section-kicker">{eyebrow}</div><h1>{title}</h1>{intro && <p>{intro}</p>}</section>{children}</main><SiteFooter /></div>; }

export function CTA() { return <section className="page-cta"><div><div className="section-kicker">Start a conversation</div><h2>Let's build something <em>stronger.</em></h2></div><Link className="button button-orange" to="/contact">Request an enquiry <ArrowRight /></Link></section>; }
