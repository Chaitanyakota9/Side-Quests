import Image from "next/image";
import QuestBoard from "@/components/QuestBoard";
import { quests } from "@/lib/quests";
import { ArrowDown } from "lucide-react";

export default function Home() {
  const adventureCount = quests.filter((q) => q.category === "adventure").length;
  const socialCount = quests.filter((q) => q.category === "social").length;
  const creativeCount = quests.filter((q) => q.category === "creative").length;

  return (
    <main className="min-h-screen bg-[#F7F3EC]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-5 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="font-display font-medium text-[#1E1810] text-lg tracking-tight">
            Side Quests
          </span>
          <a
            href="#quests"
            className="text-sm font-medium text-[#6B6157] hover:text-[#1E1810] transition-colors"
          >
            View all
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] flex flex-col items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-bg.jpeg"
            alt="Pixel art landscape at sunset"
            fill
            className="object-cover object-center"
            priority
            quality={90}
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E1810]/20 via-transparent to-[#F7F3EC]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7F3EC] via-transparent to-transparent" style={{ height: "40%", top: "auto" }} />
        </div>

        {/* Hero text */}
        <div className="relative z-10 text-center px-5 max-w-2xl mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/80 mb-5 drop-shadow">
            22 real-life missions
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight text-white drop-shadow-lg mb-5">
            Find a fun way to{" "}
            <em className="not-italic text-[#F5C89A]">getaway</em>{" "}
            from stress.
          </h1>
          <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-md mx-auto mb-8 drop-shadow">
            No plan. No agenda. Just small adventures that pull you back into the world.
          </p>
          <a
            href="#quests"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F7F3EC] text-[#1E1810] text-sm font-medium hover:bg-white transition-colors shadow-lg"
          >
            Start a quest
            <ArrowDown size={14} strokeWidth={2.5} />
          </a>
        </div>

        {/* Stats strip */}
        <div className="absolute bottom-0 left-0 right-0 z-10 pb-6">
          <div className="max-w-5xl mx-auto px-5">
            <div className="flex justify-center gap-8 sm:gap-16">
              {[
                { label: "Adventure", count: adventureCount },
                { label: "Social", count: socialCount },
                { label: "Creative", count: creativeCount },
              ].map(({ label, count }) => (
                <div key={label} className="text-center">
                  <p className="font-display text-2xl sm:text-3xl text-[#1E1810]">{count}</p>
                  <p className="text-xs text-[#6B6157] mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider section */}
      <section className="pt-16 pb-12 px-5 max-w-5xl mx-auto text-center">
        <h2 className="font-display text-2xl sm:text-3xl text-[#1E1810] mb-3">
          Pick one. Do it today.
        </h2>
        <p className="text-sm text-[#6B6157] max-w-sm mx-auto leading-relaxed">
          Tap any card to mark it done. Use &ldquo;Surprise me&rdquo; when you can&rsquo;t decide.
          No rules, no tracking — just you and the world outside.
        </p>
      </section>

      {/* Quest board */}
      <QuestBoard />

      {/* Footer */}
      <footer className="border-t border-[#EDE7DA] py-8 px-5">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-display text-[#1E1810]">Side Quests</span>
          <p className="text-xs text-[#C4B8AA]">
            Made for anyone bored enough to actually do something about it.
          </p>
        </div>
      </footer>
    </main>
  );
}
