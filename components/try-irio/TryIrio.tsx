"use client";

// "Try Irio" — pick ingredients + a meal, and Irio's AI chef writes a recipe.

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import catalogueData from "@/lib/ingredients.json";
import { APK_HREF } from "@/lib/content";
import { askChef, ChefError, type Ingredient, type MealId, type Recipe } from "./chef";

const catalogue = catalogueData as Ingredient[];
const STORE_KEY = "irio-try-pantry";
const MAX_SELECTED = 25;
const MEALS: { id: MealId; label: string; icon: string }[] = [
  { id: "breakfast", label: "Breakfast", icon: "☀" },
  { id: "lunch", label: "Lunch", icon: "◐" },
  { id: "dinner", label: "Dinner", icon: "☾" },
];
const GROUPS = ["Carbs", "Proteins", "Vegetables", "Fruits", "Dairy & extras", "Spices & extras"];
const LOADING_LINES = ["Checking your pantry…", "Heating the sufuria…", "Chopping the onions…", "Tasting for salt…", "Plating up…"];

const mealForNow = (): MealId => {
  const h = new Date().getHours();
  return h < 11 ? "breakfast" : h < 16 ? "lunch" : "dinner";
};
const tidy = (s: string) => s.replace(/[^\p{L}\p{N} '-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 30);
const store = {
  load(): string[] {
    try {
      const v = JSON.parse(localStorage.getItem(STORE_KEY) ?? "[]");
      return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  },
  save(names: string[]) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(names));
    } catch {
      /* private mode */
    }
  },
};

// ── Ingredient picker ──────────────────────────────────────────────────────
function Picker({
  selected,
  toggle,
  addCustom,
  clear,
}: {
  selected: string[];
  toggle: (name: string) => void;
  addCustom: (name: string) => void;
  clear: () => void;
}) {
  const [group, setGroup] = useState(GROUPS[0]);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const custom = tidy(query);

  const visible = useMemo(() => {
    if (!q) return catalogue.filter((i) => i.group === group);
    return catalogue.filter(
      (i) => i.name.toLowerCase().includes(q) || i.aliases.some((a) => a.toLowerCase().includes(q)),
    );
  }, [group, q]);

  const exact = catalogue.some((i) => i.name.toLowerCase() === q) || selected.some((s) => s.toLowerCase() === q);
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (visible.length === 1) {
      toggle(visible[0].name);
      setQuery("");
    } else if (q && !exact && custom) {
      addCustom(custom);
      setQuery("");
    }
  };

  return (
    <div className="ti-picker">
      <label className="ti-search">
        <span className="ti-visually-hidden">Search ingredients</span>
        <input
          type="search"
          placeholder="Search — e.g. sukuma, ndengu, eggs"
          value={query}
          onChange={(e) => setQuery(e.currentTarget.value)}
          onKeyDown={onKey}
          autoComplete="off"
        />
      </label>

      {!q && (
        <div className="ti-groups" role="tablist" aria-label="Ingredient groups">
          {GROUPS.map((g) => {
            const count = selected.filter((s) => catalogue.find((i) => i.name === s)?.group === g).length;
            return (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={g === group}
                className={"ti-group" + (g === group ? " is-on" : "")}
                onClick={() => setGroup(g)}
              >
                {g}
                <span className="ti-count">{count || ""}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="ti-chips">
        {visible.map((i) => {
          const on = selected.includes(i.name);
          return (
            <button
              key={i.id}
              type="button"
              className={"ti-chip" + (on ? " is-on" : "")}
              aria-pressed={on}
              onClick={() => toggle(i.name)}
            >
              {on ? "✓ " : "+ "}
              {i.name}
            </button>
          );
        })}
        {q && !exact && custom && (
          <button
            type="button"
            className="ti-chip ti-chip-custom"
            onClick={() => {
              addCustom(custom);
              setQuery("");
            }}
          >
            + Add “{custom}”
          </button>
        )}
        {q && visible.length === 0 && !custom && <p className="ti-empty">No match.</p>}
      </div>

      <div className="ti-tray" aria-live="polite">
        <div className="ti-tray-head">
          <span>
            In your kitchen <b>{selected.length}</b>
          </span>
          {selected.length > 0 && (
            <button type="button" className="ti-link" onClick={clear}>
              Clear
            </button>
          )}
        </div>
        {selected.length === 0 ? (
          <p className="ti-tray-empty">Tap ingredients above. Salt, oil and water are assumed.</p>
        ) : (
          <div className="ti-tray-list">
            {selected.map((s) => (
              <button key={s} type="button" className="ti-pill" onClick={() => toggle(s)} aria-label={"Remove " + s}>
                {s} <span aria-hidden="true">×</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Recipe card ────────────────────────────────────────────────────────────
function RecipeCard({ recipe, meal, onAnother, busy }: { recipe: Recipe; meal: MealId; onAnother: () => void; busy: boolean }) {
  const [done, setDone] = useState<Set<number>>(new Set());
  useEffect(() => setDone(new Set()), [recipe]);
  const total = (recipe.prep_time_minutes || 0) + (recipe.cook_time_minutes || 0);
  const toggleStep = (i: number) =>
    setDone((d) => {
      const n = new Set(d);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <article className="ti-recipe">
      <header className="ti-recipe-head">
        <span className="ti-stamp">{meal} · AI chef</span>
        <h3>{recipe.name}</h3>
        {recipe.description && <p>{recipe.description}</p>}
        <ul className="ti-meta">
          <li>
            <b>{total}</b> min
          </li>
          <li>
            <b>{recipe.servings}</b> servings
          </li>
          <li className={"ti-diff " + recipe.difficulty.toLowerCase()}>{recipe.difficulty}</li>
        </ul>
      </header>

      <div className="ti-recipe-body">
        <section>
          <h4>Ingredients</h4>
          <ul className="ti-ing">
            {recipe.ingredients.map((i, idx) => (
              <li key={idx} className={i.from_pantry ? "" : "is-buy"}>
                <span className="ti-tick" aria-hidden="true">
                  {i.from_pantry ? "✓" : "+"}
                </span>
                <span>
                  <b>{i.quantity}</b> {i.name}
                  {i.preparation ? <em>, {i.preparation}</em> : null}
                </span>
                {!i.from_pantry && <span className="ti-buy">buy</span>}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h4>
            Method <small>tap a step when it&apos;s done</small>
          </h4>
          <ol className="ti-steps">
            {recipe.steps.map((s, i) => (
              <li key={i} className={done.has(i) ? "is-done" : ""}>
                <button type="button" onClick={() => toggleStep(i)} aria-pressed={done.has(i)}>
                  <span className="ti-num">{i + 1}</span>
                  <span>{s}</span>
                </button>
              </li>
            ))}
          </ol>
          {recipe.tip && (
            <p className="ti-tip">
              <b>Chef&apos;s tip</b> {recipe.tip}
            </p>
          )}
        </section>
      </div>

      <footer className="ti-recipe-foot">
        <button type="button" className="btn-ghost ti-btn" onClick={onAnother} disabled={busy}>
          ↻ Another idea
        </button>
        <a className="btn-primary ti-btn" href={APK_HREF} download>
          Save it in the app — free
        </a>
      </footer>
    </article>
  );
}

function Kitchen({ busy, error, limited, line }: { busy: boolean; error: string | null; limited: boolean; line: string }) {
  if (busy) {
    return (
      <div className="ti-state ti-loading" role="status">
        <div className="ti-pot" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="ti-state-title">The AI chef is cooking</p>
        <p className="ti-state-sub">{line}</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="ti-state ti-error" role="alert">
        <p className="ti-state-title">{limited ? "That's a lot of cooking!" : "Hmm, no recipe yet"}</p>
        <p className="ti-state-sub">{error}</p>
        {limited && (
          <a className="btn-primary ti-btn" href={APK_HREF} download>
            Get Irio free
          </a>
        )}
      </div>
    );
  }
  return (
    <div className="ti-state">
      <p className="ti-state-title">Your recipe appears here</p>
      <ol className="ti-howto">
        <li>Pick what&apos;s in your kitchen</li>
        <li>Choose breakfast, lunch or dinner</li>
        <li>The AI chef writes you a full recipe</li>
      </ol>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
interface ChefState {
  busy: boolean;
  error: string | null;
  limited: boolean;
  recipe: Recipe | null;
  meal: MealId | null;
}

export default function TryIrio() {
  const [meal, setMeal] = useState<MealId>("dinner");
  const [selected, setSelected] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [state, setState] = useState<ChefState>({ busy: false, error: null, limited: false, recipe: null, meal: null });
  const [shown, setShown] = useState<string[]>([]);
  const [lineIdx, setLineIdx] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);

  // Browser-only state is read after hydration so server and client markup match.
  useEffect(() => {
    setMeal(mealForNow());
    setSelected(store.load());
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) store.save(selected);
  }, [selected, loaded]);
  useEffect(() => {
    if (!state.busy) return;
    setLineIdx(0);
    const t = setInterval(() => setLineIdx((i) => (i + 1) % LOADING_LINES.length), 1600);
    return () => clearInterval(t);
  }, [state.busy]);

  const toggle = (name: string) =>
    setSelected((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name].slice(-MAX_SELECTED)));
  const addCustom = (name: string) => setSelected((s) => (s.includes(name) ? s : [...s, name].slice(-MAX_SELECTED)));

  const cook = async (another = false) => {
    if (selected.length < 2 || state.busy) return;
    const avoid = another ? shown.slice(-5) : [];
    setState((s) => ({ ...s, busy: true, error: null, limited: false }));
    if (window.matchMedia("(max-width: 900px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
    try {
      const recipe = await askChef({ ingredients: selected, meal, avoid });
      setShown((n) => [...n, recipe.name]);
      setState({ busy: false, error: null, limited: false, recipe, meal });
    } catch (e) {
      const err = e instanceof ChefError ? e : new ChefError("Something went wrong. Try again.");
      setState({ busy: false, error: err.message, limited: err.limited, recipe: null, meal: null });
    }
  };

  const needMore = selected.length < 2;

  return (
    <div className="ti-app">
      <div className="ti-panel ti-left">
        <p className="ti-step">
          <span>1</span> What&apos;s in your kitchen?
        </p>
        <Picker selected={selected} toggle={toggle} addCustom={addCustom} clear={() => setSelected([])} />

        <p className="ti-step">
          <span>2</span> What are you cooking?
        </p>
        <div className="ti-meals" role="radiogroup" aria-label="Meal">
          {MEALS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={meal === m.id}
              className={"ti-meal" + (meal === m.id ? " is-on" : "")}
              onClick={() => setMeal(m.id)}
            >
              <span aria-hidden="true">{m.icon}</span> {m.label}
            </button>
          ))}
        </div>

        <button type="button" className="btn-primary ti-cook" onClick={() => cook(false)} disabled={needMore || state.busy}>
          {state.busy ? "Cooking…" : needMore ? "Pick at least 2 ingredients" : `Cook my ${meal} →`}
        </button>
      </div>

      <div className="ti-panel ti-right" ref={resultRef}>
        {state.recipe && state.meal && !state.busy && !state.error ? (
          <RecipeCard recipe={state.recipe} meal={state.meal} busy={state.busy} onAnother={() => cook(true)} />
        ) : (
          <Kitchen busy={state.busy} error={state.error} limited={state.limited} line={LOADING_LINES[lineIdx]} />
        )}
      </div>
    </div>
  );
}
