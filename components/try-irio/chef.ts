// AI chef client. The call goes to the Supabase Edge Function `web-recipe`,
// which holds the model key server-side. Add ?mock to the page URL to preview
// the UI without calling the AI.

export const ENDPOINT = "https://zemonvovacmxefcwrcog.supabase.co/functions/v1/web-recipe";

export type MealId = "breakfast" | "lunch" | "dinner";

export interface Ingredient {
  id: string;
  name: string;
  group: string;
  aliases: string[];
}

export interface Recipe {
  name: string;
  description?: string;
  cuisine?: string;
  difficulty: string;
  servings: number;
  prep_time_minutes?: number;
  cook_time_minutes?: number;
  ingredients: { name: string; quantity: string; preparation?: string; from_pantry: boolean }[];
  steps: string[];
  tip?: string;
  to_buy?: string[];
}

export class ChefError extends Error {
  constructor(message: string, readonly limited = false) {
    super(message);
  }
}

const isMock = () => typeof location !== "undefined" && new URLSearchParams(location.search).has("mock");

export async function askChef(req: { ingredients: string[]; meal: MealId; avoid: string[] }): Promise<Recipe> {
  if (isMock()) {
    await new Promise((r) => setTimeout(r, 1800));
    return mockRecipe(req.meal, req.ingredients);
  }
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw new ChefError("You're offline. The AI chef needs an internet connection — try again once you're back online.");
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 50_000);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.recipe) {
      throw new ChefError(data.message || "The AI chef is busy right now. Try again in a moment.", res.status === 429);
    }
    return data.recipe as Recipe;
  } catch (e) {
    if (e instanceof ChefError) throw e;
    if (e instanceof DOMException && e.name === "AbortError") throw new ChefError("The AI chef took too long. Try again.");
    if (e instanceof TypeError) throw new ChefError("Couldn't reach the AI chef. Check your connection and try again.");
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

function mockRecipe(meal: MealId, have: string[]): Recipe {
  return {
    name: meal === "breakfast" ? "Spiced Mayai na Chapati Rolls" : "Coconut Bean Stew with Sukuma",
    description: "A cosy, budget-friendly Kenyan plate built from what you already have.",
    cuisine: "Kenyan",
    difficulty: "Easy",
    servings: 4,
    prep_time_minutes: 10,
    cook_time_minutes: 25,
    ingredients: [
      ...have.slice(0, 5).map((n) => ({ name: n.toLowerCase(), quantity: "1 cup", preparation: "", from_pantry: true })),
      { name: "dhania", quantity: "1 bunch", preparation: "chopped", from_pantry: false },
    ],
    steps: [
      "Heat 2 tablespoons of oil in a sufuria over medium heat.",
      "Fry the onions for 5 minutes until soft and golden.",
      "Add tomatoes and a pinch of salt; cook down for 8 minutes into a thick sauce.",
      "Stir in the main ingredients and simmer gently for 10 minutes.",
      "Finish with dhania and serve hot.",
    ],
    tip: "Let the tomatoes fully melt before adding anything else — that's where the flavour is.",
    to_buy: ["dhania"],
  };
}
