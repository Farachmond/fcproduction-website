import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main role="main">
      <Nav />
      <Hero />
      <Projects />
      <div className="section-fade fade-to-light" aria-hidden="true" />
      {/* Reviews verschijnen zodra de database is gekoppeld in Vercel */}
      {process.env.SUPABASE_URL ? <Reviews /> : null}
      <About />
      <Contact />
      <div className="section-fade fade-to-dark" aria-hidden="true" />
      <Footer />
    </main>
  );
}
