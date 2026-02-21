import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      {/* Subtle radial glow behind logo */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-amber/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6">
        <Image
          src="/cow-only.jpg"
          alt="Highland House Coffee — Highland cow with a coffee cup on its horn"
          width={200}
          height={200}
          priority
          className="rounded-2xl drop-shadow-2xl"
        />

        <h1 className="font-heading text-4xl leading-tight font-bold tracking-tight text-cream sm:text-5xl md:text-6xl">
          A Taste of the Highlands
          <br />
          <span className="text-amber">in Every Cup</span>
        </h1>

        <p className="max-w-lg text-lg leading-relaxed text-cream-muted">
          Handcrafted espresso, Scottish-inspired specials, and warm Highland
          hospitality — served fresh from our mobile trailer, wherever the
          road takes us.
        </p>

        <a
          href="#menu"
          className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-amber bg-amber/10 px-8 py-3 font-medium text-amber transition-all hover:bg-amber hover:text-background"
        >
          Explore the Menu
          <ArrowDown size={18} />
        </a>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 animate-bounce text-cream-muted/50">
        <ArrowDown size={20} />
      </div>
    </section>
  );
}
