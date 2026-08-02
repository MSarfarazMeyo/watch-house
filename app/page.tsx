import { CartDrawer } from "@/components/store/cart-drawer";
import { Catalog } from "@/components/store/catalog";
import { SiteHeader } from "@/components/store/site-header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { HeroImage } from "@/components/store/hero-image";
import { ArrowRight, BadgeCheck, RefreshCcw, Shield, Truck } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Truck, label: "Free Shipping", sub: "On orders over Rs. 50,000" },
  { icon: Shield, label: "2-Year Warranty", sub: "On every timepiece" },
  { icon: RefreshCcw, label: "30-Day Returns", sub: "Hassle-free policy" },
  { icon: BadgeCheck, label: "Authentic Only", sub: "100% genuine pieces" },
];

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section
          className="relative overflow-hidden"
          style={{ background: "hsl(var(--primary))" }}
        >
          {/* background glow */}
          <div className="pointer-events-none absolute right-0 top-0 h-[600px] w-[600px] -translate-y-1/4 translate-x-1/4 rounded-full" style={{ background: "radial-gradient(circle, hsl(43 74% 55% / 0.08) 0%, transparent 70%)" }} />

          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-24 sm:px-6 sm:py-32 md:flex-row md:items-center md:justify-between">
            {/* Left: text */}
            <div className="flex-1 text-left">
              <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "hsl(43 74% 60%)" }}>
                Where Every Second Counts
              </p>
              <h1 className="animate-fade-up-delay mt-4 leading-none text-white">
                <span className="block text-4xl font-bold tracking-tight sm:text-5xl">Welcome to</span>
                <span className="block" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.06em", color: "hsl(43 74% 60%)" }}>Watch House</span>
              </h1>
              <p className="animate-fade-up-delay2 mt-5 max-w-sm text-sm leading-relaxed" style={{ color: "hsl(0 0% 100% / 0.5)" }}>
                Precision. Craft. Time.<br />Curated watches for those who wear their standards.
              </p>
              <div className="animate-fade-up-delay2 mt-8">
                <Button
                  size="lg"
                  className="rounded-full px-10 font-semibold"
                  style={{ backgroundColor: "hsl(43 74% 50%)", color: "white" }}
                  asChild
                >
                  <Link href="#catalog">
                    Shop Collection <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: glowing watch image */}
            <div className="animate-fade-up-delay flex flex-shrink-0 items-center justify-center">
              <HeroImage />
            </div>
          </div>
        </section>

        {/* Features strip */}
        <section id="features" className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4">
            {features.map((f, i) => (
              <div key={f.label} className="flex flex-col items-center gap-2 px-4 py-8 text-center">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ backgroundColor: "hsl(43 74% 55% / 0.12)" }}
                >
                  <f.icon className="h-5 w-5" style={{ color: "hsl(43 74% 45%)" }} />
                </div>
                <span className="text-sm font-semibold text-foreground">{f.label}</span>
                <span className="text-xs text-muted-foreground">{f.sub}</span>
              </div>
            ))}
          </div>
        </section>

        <Catalog />
      </main>

      {/* Footer */}
      <footer style={{ background: "hsl(var(--primary))" }} className="text-white/70">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-col gap-10 sm:flex-row sm:justify-between sm:gap-20">
            <div className="max-w-sm">
              <p className="text-lg font-bold tracking-tight text-white" style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic" }}>Watch House</p>
              <p className="mt-3 text-sm leading-relaxed">
                Curated timepieces for the discerning collector. Quality you can feel on your wrist.
              </p>
              <Link href="/admin/login" className="mt-4 inline-block text-xs transition-colors hover:text-white" style={{ color: "hsl(43 74% 60%)" }}>Admin Login →</Link>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: "hsl(43 74% 60%)" }}>
                Contact
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>watchhouse@gmail.com</li>
                <li>+92 342 1922652</li>
                <li>24/7 Available</li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-white/10" />
          <div className="flex flex-col items-center justify-between gap-3 text-xs sm:flex-row">
            <p>© {new Date().getFullYear()} Watch House. All rights reserved.</p>
            <div className="flex items-center gap-5">
              {["Privacy Policy", "Terms of Service"].map((l) => (
                <a key={l} href="#" className="transition-colors hover:text-white">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
