"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Stars from "./Stars";
import type { PublicReview } from "@/lib/reviews";

type Data = { reviews: PublicReview[]; count: number; average: number };

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" });

export default function Reviews() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [data, setData] = useState<Data | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const load = useCallback(() => {
    fetch("/api/reviews", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: Data) => setData(d))
      .catch(() => setData({ reviews: [], count: 0, average: 0 }));
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <section id="reviews" ref={ref} data-watermark="FCPRODUCTION" className="theme-light relative py-24 md:py-32 overflow-hidden" style={{ background: "var(--bg)" }}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "rgba(var(--ink),0.06)" }} aria-hidden="true" />

      <div className="px-6 lg:px-12 max-w-7xl mx-auto text-center">
        <p className="section-label mb-3 md:mb-6">Wat Klanten Zeggen</p>
        <h2 className="text-white font-black uppercase mb-8 md:mb-10" style={{ fontSize: "clamp(2rem, 6vw, 5rem)", lineHeight: 0.9, letterSpacing: "-0.02em" }}>
          Reviews
        </h2>

        {data && data.count > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-3 mb-10 md:mb-14"
          >
            <div className="flex items-center gap-4">
              <span className="text-white font-black" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", lineHeight: 1 }}>
                {data.average.toFixed(1).replace(".", ",")}
              </span>
              <div className="text-left">
                <Stars value={data.average} size={18} />
                <p className="section-label mt-2">{data.count} {data.count === 1 ? "review" : "reviews"}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {data === null ? (
        <div className="h-48" aria-hidden="true" />
      ) : data.count === 0 ? (
        <p className="text-center text-sm px-6 mb-10" style={{ color: "var(--text-muted)" }}>
          Nog geen reviews. Werkte je met mij samen? Laat als eerste een review achter.
        </p>
      ) : (
        <ReviewRow reviews={data.reviews} />
      )}

      <div className="text-center mt-10 px-6">
        <button
          onClick={() => setFormOpen((o) => !o)}
          aria-expanded={formOpen}
          className="rounded-full inline-flex items-center px-8 py-4 text-xs font-semibold tracking-widest uppercase transition-all duration-300 border glass-card"
          style={{ color: formOpen ? "rgb(var(--ink))" : "rgba(var(--ink),0.5)", borderColor: formOpen ? "rgba(var(--ink),0.5)" : "rgba(var(--ink),0.15)" }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(var(--ink),0.5)"; e.currentTarget.style.color = "rgb(var(--ink))"; }}
          onMouseLeave={(e) => { if (!formOpen) { e.currentTarget.style.borderColor = "rgba(var(--ink),0.15)"; e.currentTarget.style.color = "rgba(var(--ink),0.5)"; } }}
        >
          {formOpen ? "Sluiten" : "Schrijf Een Review"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {formOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ReviewForm onPublished={load} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Automatisch doorlopende reviewbalk ---------- */

const AUTO_SPEED = 35; // pixels per seconde

function ReviewCard({ review: r }: { review: PublicReview }) {
  return (
    <article className="glass-card rounded-[22px] flex-shrink-0 flex flex-col p-6 md:p-7 w-[280px] md:w-[340px]">
      <Stars value={r.rating} />
      <p className="text-sm leading-relaxed text-white/80 mt-4 mb-6 flex-1 whitespace-pre-line">&ldquo;{r.body}&rdquo;</p>
      <div className="pt-4" style={{ borderTop: "1px solid rgba(var(--ink),0.08)" }}>
        <p className="text-white font-bold text-sm">{r.name}</p>
        {r.company && <p className="section-label mt-1" style={{ fontSize: "0.55rem" }}>{r.company}</p>}
        <p className="text-xs mt-2" style={{ color: "var(--text-soft)" }}>{fmtDate(r.created_at)}</p>
      </div>
    </article>
  );
}

function ReviewRow({ reviews }: { reviews: PublicReview[] }) {
  // Met één of twee reviews zou je steeds dezelfde kaart naast zichzelf zien.
  if (reviews.length < 3) {
    return (
      <div className="flex flex-wrap justify-center gap-3 py-3 px-6">
        {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
      </div>
    );
  }
  return <ReviewMarquee reviews={reviews} />;
}

function ReviewMarquee({ reviews }: { reviews: PublicReview[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);
  const motionState = useRef({ pos: 0, glide: 0, velocity: 0, focus: false, dragging: false });

  // Genoeg kopieën om ook brede schermen naadloos te vullen
  useEffect(() => {
    const measure = () => {
      const view = viewport.current?.clientWidth ?? 0;
      const width = group.current?.offsetWidth ?? 0;
      if (width) setCopies(Math.ceil(view / width) + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    if (group.current) observer.observe(group.current);
    return () => observer.disconnect();
  }, [reviews]);

  useEffect(() => {
    const view = viewport.current;
    if (!view) return;
    const s = motionState.current;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!s.dragging) {
        // Pijlknoppen: vloeiend naar het doel
        const step = s.glide * (1 - Math.exp(-dt * 7));
        s.pos += step;
        s.glide = Math.abs(s.glide - step) < 0.3 ? 0 : s.glide - step;
        // Uitrollen na een veeg
        s.pos += s.velocity * dt;
        s.velocity = Math.abs(s.velocity) < 5 ? 0 : s.velocity * Math.exp(-dt * 4);
        // Loopt altijd door, net als de foto's; alleen toetsenbordfocus zet hem stil
        if (!s.focus) s.pos += AUTO_SPEED * dt;
      }
      const width = group.current?.offsetWidth ?? 0;
      if (width && track.current) {
        s.pos = ((s.pos % width) + width) % width;
        track.current.style.transform = `translate3d(${-s.pos}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    // Alleen rekenen zolang de balk in beeld is
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(view);

    // Horizontaal scrollen met trackpad
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      s.pos += e.deltaX;
      s.velocity = 0;
    };
    view.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      view.removeEventListener("wheel", onWheel);
    };
  }, []);

  const move = (dir: number) => {
    const s = motionState.current;
    const card = group.current?.querySelector("article");
    s.velocity = 0;
    s.glide += dir * ((card?.offsetWidth ?? 340) + 12);
  };

  const drag = useRef({ x: 0, t: 0 });
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const s = motionState.current;
    s.dragging = true;
    s.velocity = 0;
    s.glide = 0;
    drag.current = { x: e.clientX, t: e.timeStamp };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = motionState.current;
    if (!s.dragging) return;
    const dx = drag.current.x - e.clientX;
    const dt = Math.max(e.timeStamp - drag.current.t, 1) / 1000;
    s.pos += dx;
    s.velocity = Math.max(-2500, Math.min(2500, s.velocity * 0.6 + (dx / dt) * 0.4));
    drag.current = { x: e.clientX, t: e.timeStamp };
    if (track.current) track.current.style.transform = `translate3d(${-s.pos}px, 0, 0)`;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = motionState.current;
    if (!s.dragging) return;
    s.dragging = false;
    if (e.timeStamp - drag.current.t > 80) s.velocity = 0;
  };

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6 }}
    >
      <div
        ref={viewport}
        className="overflow-hidden py-3 select-none cursor-grab active:cursor-grabbing"
        style={{
          touchAction: "pan-y",
          maskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
        role="region"
        tabIndex={0}
        aria-label="Reviews"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onFocus={(e) => { motionState.current.focus = e.currentTarget.matches(":focus-visible"); }}
        onBlur={() => { motionState.current.focus = false; }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }}
      >
        <div ref={track} className="flex w-max" style={{ willChange: "transform" }}>
          {Array.from({ length: copies }, (_, c) => (
            <div key={c} ref={c === 0 ? group : undefined} className="flex gap-3 pr-3 flex-shrink-0" aria-hidden={c > 0 || undefined}>
              {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:flex justify-center gap-2 mt-6">
        {[-1, 1].map((dir) => (
          <button
            key={dir}
            onClick={() => move(dir)}
            aria-label={dir < 0 ? "Vorige reviews" : "Volgende reviews"}
            className="w-10 h-10 border flex items-center justify-center transition-colors duration-300 text-white/50 hover:text-white"
            style={{ borderColor: "rgba(var(--ink),0.15)" }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} style={{ transform: dir < 0 ? "rotate(180deg)" : undefined }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/* ---------- Formulier ---------- */

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      remove: (id?: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const inputClass =
  "w-full bg-transparent text-white/80 px-5 py-4 text-sm focus:outline-none transition-all duration-300 placeholder:text-white/20 glass-card";

function ReviewForm({ onPublished }: { onPublished: () => void }) {
  const [form, setForm] = useState({ name: "", company: "", body: "", website: "" });
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [consent, setConsent] = useState(false);
  const [token, setToken] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "published" | "pending">("idle");
  const [error, setError] = useState("");
  const startedAt = useRef(Date.now());
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!SITE_KEY) return;
    const render = () => {
      if (!window.turnstile || !widgetEl.current || widgetId.current) return;
      widgetId.current = window.turnstile.render(widgetEl.current, {
        sitekey: SITE_KEY,
        theme: "dark",
        language: "nl",
        callback: (t: string) => setToken(t),
        "expired-callback": () => setToken(""),
        "error-callback": () => setToken(""),
      });
    };
    if (window.turnstile) render();
    else {
      let script = document.querySelector<HTMLScriptElement>("script[data-turnstile]");
      if (!script) {
        script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.dataset.turnstile = "1";
        document.head.appendChild(script);
      }
      script.addEventListener("load", render);
    }
    return () => {
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.body.trim()) return setError("Vul je naam en review in.");
    if (!rating) return setError("Kies een sterrenbeoordeling.");
    if (!consent) return setError("Geef toestemming voor publicatie.");
    if (SITE_KEY && !token) return setError("Wacht even tot de beveiligingscontrole klaar is.");
    setState("sending");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating, consent, turnstileToken: token, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Er ging iets mis. Probeer het opnieuw.");
        setState("idle");
        setToken("");
        if (window.turnstile && widgetId.current) window.turnstile.reset(widgetId.current);
        return;
      }
      setState(data.status === "published" ? "published" : "pending");
      if (data.status === "published") onPublished();
    } catch {
      setError("Geen verbinding. Probeer het opnieuw.");
      setState("idle");
    }
  };

  if (state === "published" || state === "pending") {
    return (
      <div className="max-w-xl mx-auto px-6 pt-12 pb-4 flex flex-col items-center text-center">
        <div className="w-16 h-16 border border-white/20 flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-black uppercase text-white mb-3" style={{ letterSpacing: "-0.02em" }}>Bedankt!</h3>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          {state === "published"
            ? "Je review staat nu online."
            : "Je review is ontvangen en wordt eerst gecontroleerd voordat hij online komt."}
        </p>
      </div>
    );
  }

  const shown = hover || rating;
  return (
    <form onSubmit={submit} className="max-w-xl mx-auto px-6 pt-10 space-y-4 text-left" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input className={inputClass} placeholder="Naam *" aria-label="Naam" required maxLength={80} autoComplete="name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className={inputClass} placeholder="Bedrijfsnaam (optioneel)" aria-label="Bedrijfsnaam" maxLength={100} autoComplete="organization"
          value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
      </div>

      {/* Honeypot: onzichtbaar voor bezoekers */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} /></label>
      </div>

      <div className="glass-card rounded-[22px] px-5 py-4 flex items-center justify-between gap-4">
        <span className="text-sm text-white/40">Beoordeling *</span>
        <div className="flex gap-1" role="radiogroup" aria-label="Sterrenbeoordeling" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} ${n === 1 ? "ster" : "sterren"}`}
              onClick={() => setRating(n)} onMouseEnter={() => setHover(n)}
              className="p-1 transition-transform duration-200 hover:scale-110">
              <svg viewBox="0 0 24 24" width={22} height={22} fill={n <= shown ? "rgb(var(--ink))" : "rgba(var(--ink),0.15)"} style={{ transition: "fill 0.2s" }}>
                <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <textarea className={`${inputClass} resize-none`} rows={5} placeholder="Jouw ervaring *" aria-label="Review" required maxLength={1500}
        value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />

      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-white w-4 h-4 flex-shrink-0" />
        <span className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
          Ik geef toestemming om mijn naam, bedrijfsnaam en review openbaar te tonen op fcproduction.nl.
        </span>
      </label>

      {SITE_KEY && <div ref={widgetEl} className="min-h-[65px]" />}

      {error && <p className="text-sm" role="alert" style={{ color: "var(--error)" }}>{error}</p>}

      <button type="submit" disabled={state === "sending"}
        className="w-full flex items-center justify-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-300 border"
        style={{ background: state === "sending" ? "transparent" : "rgb(var(--ink))", color: state === "sending" ? "rgba(var(--ink),0.5)" : "rgb(var(--paper))", borderColor: "rgb(var(--ink))", cursor: state === "sending" ? "not-allowed" : "pointer" }}>
        {state === "sending" ? "Versturen..." : "Review Plaatsen"}
      </button>
    </form>
  );
}
