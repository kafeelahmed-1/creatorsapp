import card1 from "@/assets/card-1.jpg";
import card2 from "@/assets/card-2.jpg";
import card3 from "@/assets/card-3.jpg";
import card4 from "@/assets/card-4.jpg";

const cards = [
  { img: card1, title: "Golden Hour", tag: "Editorial", href: "#" },
  { img: card2, title: "Soft Pastel", tag: "Daily", href: "#" },
  { img: card3, title: "Emerald Night", tag: "Private", href: "#" },
  { img: card4, title: "Citrus Mood", tag: "Fresh", href: "#" },
];

export function FeatureCards() {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 pb-16 pt-2 sm:px-6">
      <div className="mx-auto grid max-w-[280px] grid-cols-2 gap-3 sm:max-w-none sm:gap-5">
        {cards.map((c) => (
          <a
            key={c.title}
            href={c.href}
            className="glass group relative block overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={c.img}
                alt={c.title}
                width={768}
                height={768}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
            </div>
          </a>
        ))}
      </div>
      <p className="mt-16 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        © 2026 — Crafted with intention
      </p>
    </section>
  );
}
