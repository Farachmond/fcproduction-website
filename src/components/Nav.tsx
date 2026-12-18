"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const links = [
  { href: "#projects", label: "Projecten" },
  { href: "#about", label: "Over mij" },
  { href: "#contact", label: "Contact" },
];

// Coming soon-pagina; wordt "https://portal.fcproduction.nl/login" zodra het portaal live is
export const PORTAL_URL = "/portaal";

const contactItems = [
  {
    label: "Bel +31 6 16 05 72 28",
    value: "+31 6 16 05 72 28",
    href: "tel:+31616057228",
    hideOnMobile: true,
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z"/>
      </svg>
    ),
  },
  {
    label: "Mail info@fcproduction.nl",
    value: "info@fcproduction.nl",
    href: "mailto:info@fcproduction.nl",
    hideOnMobile: true,
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "WhatsApp",
    href: "https://wa.me/31616057228",
    external: true,
    hideOnMobile: false,
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.82 11.82 0 0012.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 005.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41z"/>
      </svg>
    ),
  },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 transition-all duration-700"
      style={scrolled ? {
        /* Geen backdrop-blur: die flikkert zwart boven de glazen panelen als je over een foto beweegt */
        background: "rgba(16,16,16,0.95)",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      } : {}}
    >
      {/* Contactbalk */}
      <div style={{ background: "rgba(8,8,8,0.9)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <ul className="max-w-7xl mx-auto px-6 lg:px-12 h-9 flex items-center justify-center md:justify-end gap-5 sm:gap-8 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium">
          {contactItems.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={c.label}
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300"
              >
                {c.icon}
                <span className={c.hideOnMobile ? "hidden sm:inline" : ""}>{c.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.3 }}
          className="flex items-center"
          style={{ filter: "drop-shadow(0 0 0px rgba(255,255,255,0))", transition: "filter 0.4s ease" }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.filter = "drop-shadow(0 0 12px rgba(255,255,255,0.3))"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.filter = "drop-shadow(0 0 0px rgba(255,255,255,0))"; }}
        >
          <Image src="/logo.png" alt="FC Production" width={160} height={160} className="h-20 sm:h-24 md:h-40 w-auto object-contain" style={{ opacity: 1 }} />
        </motion.a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-10 whitespace-nowrap">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}
                className="text-xs tracking-[0.25em] uppercase font-medium transition-colors duration-300"
                style={{ color: "rgba(255,255,255,0.4)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={PORTAL_URL}
              className="text-xs tracking-[0.25em] uppercase font-medium inline-block text-center whitespace-nowrap px-5 py-2.5 transition-colors duration-300"
              style={{ color: "#fff", border: "1px solid rgba(255,255,255,0.25)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#000"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#fff"; }}
            >
              Klantenportaal
              <span className="block lg:inline mt-1 lg:mt-0 lg:ml-2 text-[9px] tracking-[0.2em] opacity-60">Coming soon</span>
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col justify-between w-6 h-4"
          aria-label="menu"
        >
          <motion.span animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3 }} className="block h-px w-full bg-white origin-center" />
          <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.2 }} className="block h-px w-full bg-white" />
          <motion.span animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3 }} className="block h-px w-full bg-white origin-center" />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(8,8,8,0.97)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
          >
            <ul className="px-6 py-10 flex flex-col gap-7">
              {[...links, { href: "#contact", label: "Samenwerking" }, { href: PORTAL_URL, label: "Klantenportaal" }].map((l, i) => (
                <motion.li key={l.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                  <a href={l.href} onClick={() => setOpen(false)} className="text-2xl font-bold text-white/50 hover:text-white transition-colors">
                    {l.label}
                    {l.href === PORTAL_URL && <span className="ml-3 text-[10px] tracking-[0.2em] uppercase font-medium align-middle">Coming soon</span>}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
