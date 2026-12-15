// Static content for the landing page.

export const APK_HREF = "/irio.apk";
export const APK_SIZE = "59 MB";

export type RecipeType = "food" | "mocktail" | "cocktail";

export interface ShowcaseRecipe {
  name: string;
  type: RecipeType;
  difficulty: "Easy" | "Medium" | "Hard";
  image: string;
  description: string;
  minutes: number;
  servings: number;
  /** Fallback background while the photo loads. */
  gradient: string;
}

export const RECIPES: ShowcaseRecipe[] = [
  {
    name: "Pilau",
    type: "food",
    difficulty: "Medium",
    image: "/images/pilau.webp",
    description: "Fragrant spiced rice cooked with tender beef and authentic pilau masala — a Kenyan celebration dish.",
    minutes: 60,
    servings: 4,
    gradient: "linear-gradient(160deg, #2C1200 0%, #7B3500 45%, #C4680A 75%, #D4A017 100%)",
  },
  {
    name: "Ugali Mayai",
    type: "food",
    difficulty: "Easy",
    image: "/images/ugalimayai.jpg",
    description: "Soft white ugali with eggs scrambled into a quick tomato and onion fry — the cheap, filling everyday classic.",
    minutes: 35,
    servings: 4,
    gradient:
      "radial-gradient(rgba(31, 27, 23, 0.22) 1.6px, transparent 1.8px) 0 0/10px 10px, linear-gradient(160deg, #e2b34e 0%, #d7a437 60%, #c1922c 100%)",
  },
  {
    name: "Chicken Wet Fry",
    type: "food",
    difficulty: "Easy",
    image: "/images/chicken.webp",
    description: "Tender chicken simmered in a rich tomato-onion gravy until the sauce clings to every piece. Best with ugali.",
    minutes: 50,
    servings: 4,
    gradient: "linear-gradient(160deg, #1A0800 0%, #7B1A00 45%, #C0392B 80%, #E85D26 100%)",
  },
  {
    name: "Chapati",
    type: "food",
    difficulty: "Medium",
    image: "/images/chapati.webp",
    description: "Flaky, layered flatbreads made with all-purpose flour the perfect partner to any Kenyan stew.",
    minutes: 45,
    servings: 4,
    gradient: "linear-gradient(160deg, #2C1800 0%, #7B5200 45%, #C9A060 75%, #F5DEB3 100%)",
  },
  {
    name: "Ugali & Sukuma Wiki",
    type: "food",
    difficulty: "Easy",
    image: "/images/sukuma_wiki.webp",
    description: "The ultimate Kenyan staple — firm maize meal paired with sautéed kale and onions. Simple and iconic.",
    minutes: 30,
    servings: 4,
    gradient: "linear-gradient(160deg, #0A1A08 0%, #1A4A20 45%, #2D9B6F 80%, #4DBF90 100%)",
  },
  {
    name: "Passion Mojito",
    type: "mocktail",
    difficulty: "Easy",
    image: "/images/passion.webp",
    description: "Crushed mint, fresh passion fruit and sparkling water — a refreshing tropical twist on the classic. Zero alcohol.",
    minutes: 5,
    servings: 2,
    gradient: "linear-gradient(160deg, #0A2010 0%, #1A5C30 45%, #2D9B6F 75%, #7EC850 100%)",
  },
  {
    name: "Pineapple Ginger Cooler",
    type: "mocktail",
    difficulty: "Easy",
    image: "/images/pineapple.webp",
    description: "Fresh pineapple juice, ginger syrup and coconut water over crushed ice. A Kenyan party favourite.",
    minutes: 5,
    servings: 2,
    gradient: "linear-gradient(160deg, #1A1000 0%, #5C4400 45%, #C9A800 75%, #F5C842 100%)",
  },
  {
    name: "Mango Mint Fizz",
    type: "mocktail",
    difficulty: "Easy",
    image: "/images/mango.webp",
    description: "Fresh mango blended smooth with mint and topped with sparkling water. Bright, fruity and refreshing.",
    minutes: 5,
    servings: 2,
    gradient: "linear-gradient(160deg, #1A0800 0%, #7B3500 45%, #E88A20 75%, #F5C842 100%)",
  },
  {
    name: "Dawa",
    type: "cocktail",
    difficulty: "Easy",
    image: "/images/dawa.webp",
    description: "Kenya's beloved cocktail — vodka, lime, honey and crushed ice. Served the authentic way with a honey stick muddler.",
    minutes: 5,
    servings: 1,
    gradient: "linear-gradient(160deg, #1A1400 0%, #4A3800 45%, #B89800 75%, #D4AF37 100%)",
  },
  {
    name: "Mojito",
    type: "cocktail",
    difficulty: "Easy",
    image: "/images/mojito.webp",
    description: "White rum, fresh mint, lime juice, sugar and soda. The Cuban classic made perfectly with Irio's step-by-step guide.",
    minutes: 5,
    servings: 1,
    gradient: "linear-gradient(160deg, #0A1A08 0%, #1A4A20 45%, #2D7B50 75%, #4DBF90 100%)",
  },
  {
    name: "Tequila Sunrise",
    type: "cocktail",
    difficulty: "Easy",
    image: "/images/tequilla.webp",
    description: "Tequila, fresh orange juice and grenadine — layered for that iconic sunrise gradient. A showstopper in any glass.",
    minutes: 5,
    servings: 1,
    gradient: "linear-gradient(160deg, #0A0015 0%, #4A0010 35%, #E85D26 70%, #F5C842 100%)",
  },
];

export const SCREENSHOTS = [
  { image: "/images/app/home.webp", alt: "Home screen — Chef Mode, cooking streak and quick actions", label: "Chef Mode", sub: "Let Irio decide tonight" },
  { image: "/images/app/cook.webp", alt: "Cook screen — pick the ingredients you have", label: "Pick Ingredients", sub: "English or Swahili names" },
  { image: "/images/app/recipe_pilau.webp", alt: "Recipe screen — Kenyan Beef Pilau with a 100% pantry match", label: "Cook It", sub: "Pantry check & step timers" },
  { image: "/images/app/planner.webp", alt: "Meal planner — a week of breakfasts, lunches and dinners", label: "Plan Your Week", sub: "Up to 14 days, no repeats" },
  { image: "/images/app/drinks.webp", alt: "Drinks screen — chai, juices, mocktails and cocktails", label: "Drinks", sub: "Chai, juices & sundowners" },
  { image: "/images/app/pantry.webp", alt: "Pantry screen — ingredients grouped into carbohydrates, proteins and vitamins", label: "Your Pantry", sub: "Sorted by food group" },
];

export const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#recipes", label: "Recipes" },
  { href: "#how", label: "How it works" },
  { href: "#try", label: "Try it" },
  { href: "#screenshots", label: "Screenshots" },
];

export const EXTRA_FEATURES = [
  "Step-by-step cooking timers",
  "Shopping list with Naivas, Carrefour & Quickmart links",
  "Works without internet",
  "Save favourite recipes",
  "Allergy & diet filters",
  "Leftovers mode",
  "AI chef for custom recipes",
];
