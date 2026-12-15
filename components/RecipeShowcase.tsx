"use client";

import { useState, type CSSProperties } from "react";
import { RECIPES, type RecipeType } from "@/lib/content";

type Filter = "all" | RecipeType;

const TABS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "mocktail", label: "Mocktails" },
  { id: "cocktail", label: "Cocktails" },
];

const TAG_LABEL: Record<RecipeType, string> = { food: "Food", mocktail: "Mocktail", cocktail: "Cocktail" };

export default function RecipeShowcase() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = RECIPES.filter((r) => filter === "all" || r.type === filter);

  return (
    <>
      <div className="recipe-tabs reveal">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={"recipe-tab" + (t.id === filter ? " active" : "")}
            aria-pressed={t.id === filter}
            onClick={() => setFilter(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="recipe-grid" id="recipeGrid">
        {visible.map((r, i) => (
          // Keying on the filter remounts the cards so the entrance animation replays.
          <article
            key={`${filter}-${r.name}`}
            className="recipe-card active"
            data-type={r.type}
            style={{ "--card-grad": r.gradient, "--ci-delay": `${i * 0.06}s` } as CSSProperties}
          >
            <div className="rc-img">
              <img src={r.image} loading="lazy" decoding="async" alt={r.name} />
            </div>
            <div className="rc-overlay" />
            <div className="rc-content">
              <div className="rc-top">
                <span className={`rc-tag ${r.type}`}>{TAG_LABEL[r.type]}</span>
                <span className={`rc-diff ${r.difficulty.toLowerCase()}`}>{r.difficulty}</span>
              </div>
              <div className="rc-bottom">
                <h3>{r.name}</h3>
                <p className="rc-desc">{r.description}</p>
                <div className="rc-meta">
                  <span>{r.minutes} min</span>
                  <span>
                    {r.servings} {r.servings === 1 ? "serving" : "servings"}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
