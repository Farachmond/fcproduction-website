import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Klantenportaal, coming soon — FCPRODUCTION",
  description: "Het klantenportaal van FCPRODUCTION komt binnenkort online.",
  robots: { index: false },
};

export default function PortaalPage() {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 py-16 text-center">
      <Link href="/" aria-label="Terug naar de website">
        <Image src="/logo.png" alt="FC Production" width={160} height={160} priority className="h-32 md:h-40 w-auto object-contain" />
      </Link>
      <p className="section-label mt-8">Klantenportaal</p>
      <h1 className="mt-4 text-5xl md:text-7xl font-bold tracking-tight">Coming soon</h1>
      <p className="mt-6 max-w-md text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
        Het klantenportaal komt binnenkort online. Heb je nu iets nodig? Mail naar{" "}
        <a href="mailto:info@fcproduction.nl" className="text-white underline underline-offset-4">info@fcproduction.nl</a>.
      </p>
      <Link href="/" className="btn-primary mt-10">Terug naar de website</Link>
    </main>
  );
}
