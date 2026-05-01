import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Camera, Heart, Sparkles, Users } from "lucide-react";
import profile from "@/assets/profile.jpg";
import { Navbar } from "@/components/Navbar";

export const Route = createFileRoute("/creator")({
  head: () => ({
    meta: [
      { title: "About the Creator — Lina" },
      {
        name: "description",
        content: "Meet Lina — the creator behind the private world.",
      },
      { property: "og:title", content: "About the Creator — Lina" },
      {
        property: "og:description",
        content: "Behind the lens — story, vibe, philosophy.",
      },
    ],
  }),
  component: CreatorPage,
});

const stats = [
  { icon: Users, label: "Community", value: "120K+" },
  { icon: Camera, label: "Sessions", value: "320" },
  { icon: Heart, label: "Favorites", value: "98%" },
  { icon: Sparkles, label: "Years", value: "6" },
];

function CreatorPage() {
  return (
    <div className="bg-aura min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" /> Back
        </Link>

        <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
          <div className="glass overflow-hidden rounded-3xl shadow-glow">
            <img
              src={profile}
              alt="Lina"
              width={768}
              height={768}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Content Creator
            </p>
            <h1 className="text-display mt-4 text-5xl font-light leading-[1.05] sm:text-6xl">
              The girl behind <em className="text-gradient-warm not-italic italic">the lens</em>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              I don't make content for everyone — I make it for the few who actually feel it.
              Honest moments, slow mornings, late-night thoughts, and the in-between energy
              most people scroll past.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              No filters. No script. Just the version of me I usually keep private.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4 text-center">
                  <s.icon className="mx-auto h-4 w-4 text-foreground/60" />
                  <p className="text-display mt-2 text-2xl">{s.value}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="https://www.profitablecpmratenetwork.com/tigjyxjtp9?key=1cb6b650ba31d673b2574223903347e4"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-cta shadow-cta mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-[1.04] hover:shadow-glow"
            >
              Follow the journey →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
