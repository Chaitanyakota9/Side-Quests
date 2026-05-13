"use client";

import { useState, useEffect } from "react";
import { quests, Quest, Category, CATEGORIES } from "@/lib/quests";
import { Shuffle, Check, X } from "lucide-react";

const DIFFICULTY_STYLES = {
  easy: "bg-[#E8F0E6] text-[#4A7A42] border border-[#C8DCC5]",
  medium: "bg-[#F5EDDF] text-[#8B6A3E] border border-[#DDD0BC]",
  bold: "bg-[#FAF0ED] text-[#A84422] border border-[#E8C4B8]",
};

const DIFFICULTY_LABEL = {
  easy: "Easy",
  medium: "Medium",
  bold: "Bold",
};

const CATEGORY_PILL = {
  adventure: "bg-[#E8F0E6] text-[#3D6B38]",
  social: "bg-[#FAF0ED] text-[#9B4B32]",
  creative: "bg-[#F5EDDF] text-[#7A5C2E]",
};

function getCompleted(): Set<number> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem("sq-completed");
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCompleted(ids: Set<number>) {
  localStorage.setItem("sq-completed", JSON.stringify([...ids]));
}

export default function QuestBoard() {
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [spotlight, setSpotlight] = useState<Quest | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCompleted(getCompleted());
    setMounted(true);
  }, []);

  const toggleComplete = (id: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      saveCompleted(next);
      return next;
    });
  };

  const pickRandom = () => {
    const pool = filteredQuests.filter((q) => !completed.has(q.id));
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSpotlight(pick);
  };

  const filteredQuests =
    activeCategory === "all"
      ? quests
      : quests.filter((q) => q.category === activeCategory);

  const completedCount = completed.size;
  const total = quests.length;
  const progress = Math.round((completedCount / total) * 100);

  return (
    <section id="quests" className="px-5 pb-24 max-w-5xl mx-auto">
      {/* Progress bar */}
      {mounted && completedCount > 0 && (
        <div className="mb-10 p-5 rounded-2xl bg-white/70 border border-[#E8E0D4] backdrop-blur-sm">
          <div className="flex justify-between items-center mb-2.5">
            <span className="text-sm font-medium text-[#6B6157]">
              {completedCount} of {total} quests completed
            </span>
            <span className="text-sm font-medium text-[#1E1810]">{progress}%</span>
          </div>
          <div className="h-1.5 bg-[#EDE7DA] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C4623A] rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Filters + Random */}
      <div className="flex flex-wrap gap-2.5 items-center mb-10">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
            activeCategory === "all"
              ? "bg-[#1E1810] text-[#F7F3EC] border-[#1E1810]"
              : "bg-white/60 text-[#6B6157] border-[#DDD4C8] hover:border-[#1E1810] hover:text-[#1E1810]"
          }`}
        >
          All quests
        </button>
        {(Object.keys(CATEGORIES) as Category[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              activeCategory === cat
                ? "bg-[#1E1810] text-[#F7F3EC] border-[#1E1810]"
                : "bg-white/60 text-[#6B6157] border-[#DDD4C8] hover:border-[#1E1810] hover:text-[#1E1810]"
            }`}
          >
            {CATEGORIES[cat].label}
          </button>
        ))}

        <button
          onClick={pickRandom}
          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#C4623A] text-white border border-[#C4623A] hover:bg-[#A84422] transition-all duration-200 active:scale-95"
        >
          <Shuffle size={14} strokeWidth={2.5} />
          Surprise me
        </button>
      </div>

      {/* Spotlight modal */}
      {spotlight && (
        <div
          className="fixed inset-0 bg-[#1E1810]/40 backdrop-blur-sm z-50 flex items-center justify-center p-5"
          onClick={() => setSpotlight(null)}
        >
          <div
            className="bg-[#F7F3EC] rounded-3xl p-8 max-w-md w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSpotlight(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#EDE7DA] transition-colors"
            >
              <X size={16} className="text-[#6B6157]" />
            </button>
            <p className="text-xs font-medium uppercase tracking-widest text-[#6B6157] mb-1">
              Your next quest
            </p>
            <span
              className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full mb-4 ${CATEGORY_PILL[spotlight.category]}`}
            >
              {CATEGORIES[spotlight.category].label}
            </span>
            <p className="font-display text-2xl leading-snug text-[#1E1810] mb-6">
              {spotlight.title}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  toggleComplete(spotlight.id);
                  setSpotlight(null);
                }}
                className={`flex-1 py-3 rounded-2xl text-sm font-medium transition-all ${
                  completed.has(spotlight.id)
                    ? "bg-[#EDE7DA] text-[#6B6157]"
                    : "bg-[#1E1810] text-white hover:bg-[#2E2820]"
                }`}
              >
                {completed.has(spotlight.id) ? "Mark incomplete" : "Mark as done"}
              </button>
              <button
                onClick={pickRandom}
                className="px-4 py-3 rounded-2xl text-sm font-medium bg-white border border-[#DDD4C8] text-[#6B6157] hover:border-[#1E1810] hover:text-[#1E1810] transition-all"
              >
                <Shuffle size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quest grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger">
        {filteredQuests.map((quest) => {
          const done = mounted && completed.has(quest.id);
          return (
            <div
              key={quest.id}
              className={`quest-card group relative p-5 rounded-2xl border cursor-pointer select-none animate-fade-up ${
                done
                  ? "bg-white/40 border-[#DDD4C8]"
                  : "bg-white/70 border-[#E8E0D4] hover:border-[#C4B8AA] shadow-sm"
              }`}
              onClick={() => toggleComplete(quest.id)}
            >
              {/* Number */}
              <span className="absolute top-4 right-4 text-xs font-medium text-[#C4B8AA]">
                #{String(quest.id).padStart(2, "0")}
              </span>

              {/* Category + difficulty */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${CATEGORY_PILL[quest.category]}`}
                >
                  {CATEGORIES[quest.category].label}
                </span>
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${DIFFICULTY_STYLES[quest.difficulty]}`}
                >
                  {DIFFICULTY_LABEL[quest.difficulty]}
                </span>
              </div>

              {/* Title */}
              <p
                className={`font-display text-base leading-snug transition-colors ${
                  done ? "text-[#C4B8AA] line-through decoration-[#C4B8AA]" : "text-[#1E1810]"
                }`}
              >
                {quest.title}
              </p>

              {/* Check indicator */}
              <div
                className={`mt-4 flex items-center gap-1.5 text-xs font-medium transition-all ${
                  done ? "opacity-100 text-[#4A7A42]" : "opacity-0 group-hover:opacity-60 text-[#6B6157]"
                }`}
              >
                {done ? (
                  <>
                    <Check size={12} strokeWidth={2.5} />
                    Completed
                  </>
                ) : (
                  <>
                    <div className="w-3 h-3 rounded-full border border-current" />
                    Tap to mark done
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredQuests.length === 0 && (
        <p className="text-center text-[#6B6157] py-16">No quests in this category.</p>
      )}
    </section>
  );
}
