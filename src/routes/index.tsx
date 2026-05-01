import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Lock, Sparkles } from "lucide-react";
import profile from "@/assets/profile.jpg";
import { Navbar } from "@/components/Navbar";
import { FeatureCards } from "@/components/FeatureCards";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lina — Private World" },
      {
        name: "description",
        content: "Not everything is meant for everyone. A premium private profile by Lina.",
      },
      { property: "og:title", content: "Lina — Private World" },
      {
        property: "og:description",
        content: "Private content, real vibes, no filters.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-aura min-h-screen overflow-hidden">
      <Navbar />

      <main className="relative">
        <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-12 text-center">
          <div className="animate-float-slow relative">
            <div
              aria-hidden
              className="absolute inset-0 -z-10 rounded-full blur-3xl opacity-70"
              style={{ background: "var(--gradient-cta)" }}
            />
            <img
              src={profile}
              alt="Lina"
              width={192}
              height={192}
              className="h-40 w-40 rounded-full object-cover ring-1 ring-foreground/20 shadow-glow transition-transform duration-500 hover:scale-105 sm:h-48 sm:w-48"
            />
          </div>

          <h1 className="text-display mt-10 text-5xl font-light tracking-tight sm:text-7xl">
            Lina <em className="text-gradient-warm not-italic font-normal italic">Fight Girl</em>
          </h1>

          <p className="mt-6 max-w-md text-base text-muted-foreground sm:text-lg">
            Not everything is meant for everyone…
          </p>
          <p className="mt-2 max-w-md text-sm font-medium text-foreground sm:text-base">
            but if you're here, you might be exactly who this is for ✦
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              Private content <Lock className="h-3 w-3" />
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3 w-3" /> Real vibes
            </span>
            <span>No filters ↓</span>
          </div>

          <a
            href="#"
            className="bg-cta shadow-cta group mt-10 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04] hover:shadow-glow"
          >
            <span>Unlock Her World</span>
            <Lock className="h-3.5 w-3.5" />
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

        </section>

        <FeatureCards />
      </main>
    </div>
  );
}
