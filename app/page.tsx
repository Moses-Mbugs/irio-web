import type { CSSProperties } from "react";
import "./styles/try-irio.css";
import SiteNav from "@/components/SiteNav";
import Particles from "@/components/Particles";
import PageEffects from "@/components/PageEffects";
import RecipeShowcase from "@/components/RecipeShowcase";
import TryIrio from "@/components/try-irio/TryIrio";
import SiteFooter from "@/components/SiteFooter";
import { AppleIcon, CheckIcon, DownloadIcon } from "@/components/icons";
import { APK_HREF, APK_SIZE, EXTRA_FEATURES, SCREENSHOTS } from "@/lib/content";

const vars = (v: Record<string, string>) => v as CSSProperties;

export default function Home() {
  return (
    <>
      <SiteNav />
      <Particles />
      <PageEffects />

      <main>
        {/* ═══ HERO ═══ */}
        <section id="hero">
          <div className="hero-bg-glow" />
          <div className="hero-dots" />
          <div className="hero-content">
            <div className="hero-logo-wrap" id="heroLogo">
              <img src="/images/Irio.png" alt="Irio" />
            </div>
            <p className="hero-eyebrow">Your personal Kenyan chef</p>
            <h1 className="hero-title">
              Cook smarter.
              <br />
              Eat <em>Kenyan.</em>
            </h1>
            <p className="hero-sub">
              Tell Irio what&apos;s in your kitchen, it decides what you eat. From pilau to Dawa cocktails, one app covers
              everything.
            </p>
            <div className="hero-actions">
              <a href={APK_HREF} className="btn-primary" download>
                <DownloadIcon />
                Download APK — it’s free · {APK_SIZE}
              </a>
              <a href="#try" className="btn-ghost">
                Try the AI chef
              </a>
            </div>
            <div className="hero-meta">
              <span>Android 7.0+</span>
              <span className="dot">·</span>
              <span>Beta Version</span>
              <span className="dot">·</span>
              <span>Works offline</span>
              <span className="dot">·</span>
              <span className="ios-coming-soon">
                <AppleIcon width={11} height={13} />
                iOS — Coming Soon
              </span>
            </div>
          </div>
          <a href="#stats" className="hero-scroll" aria-label="Scroll down">
            <span>SCROLL</span>
            <div className="scroll-arrow" />
          </a>
        </section>

        {/* ═══ STATS ═══ */}
        <section id="stats">
          <div className="stats-inner">
            <div className="stat-item">
              <span className="stat-num" data-target="300" data-suffix="+">
                0+
              </span>
              <span className="stat-label">Kenyan Recipes</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num" data-target="7" data-suffix="-day">
                0-day
              </span>
              <span className="stat-label">Meal Plans</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num" data-target="3" data-suffix="">
                0
              </span>
              <span className="stat-label">Kenyan Supermarkets</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-num free">Free</span>
              <span className="stat-label">Forever</span>
            </div>
          </div>
        </section>

        {/* ═══ FEATURES ═══ */}
        <section id="features">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-label">What Irio does</p>
              <h2 className="section-title">
                Everything in your kitchen,
                <br />
                one tap away
              </h2>
            </div>
            <div className="features-grid">
              <div className="feature-card reveal" style={vars({ "--delay": "0s" })}>
                <div className="feature-icon" style={vars({ "--icon-bg": "#FFF0E8", "--icon-color": "#E85D26" })}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                    <path d="M7 2v20" />
                    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
                  </svg>
                </div>
                <h3>Cook with what you have</h3>
                <p>
                  Pick what&apos;s in your kitchen — even by its Swahili name. Irio matches it against 300+ Kenyan recipes
                  and shows what you can cook right now, plus what you&apos;re one ingredient away from.
                </p>
                <div className="feature-chip">300+ recipes · offline</div>
              </div>
              <div className="feature-card reveal featured-card" style={vars({ "--delay": "0.1s" })}>
                <div className="feature-badge">Most popular</div>
                <div className="feature-icon" style={vars({ "--icon-bg": "#E8F5EE", "--icon-color": "#2D9B6F" })}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <h3>Plan your whole week</h3>
                <p>
                  Generate a 3 to 14-day meal plan in seconds — breakfast, lunch and dinner, no repeats, tuned to your
                  pantry and diet. Then get the shopping list for what&apos;s missing.
                </p>
                <div className="feature-chip">Up to 14-day plans</div>
              </div>
              <div className="feature-card reveal" style={vars({ "--delay": "0.2s" })}>
                <div className="feature-icon" style={vars({ "--icon-bg": "#FFF8E0", "--icon-color": "#B8960A" })}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M8 2h8l1 10H7z" />
                    <path d="M7 12c0 5 2 8 5 8s5-3 5-8" />
                  </svg>
                </div>
                <h3>Cocktails &amp; Mocktails</h3>
                <p>
                  From masala chai and hot ginger-lemon dawa to fresh juices, mocktails and cocktails — drinks for every
                  mood, occasion and guest list.
                </p>
                <div className="feature-chip">27 drink recipes</div>
              </div>
            </div>
            <div className="extra-chips reveal">
              {EXTRA_FEATURES.map((f) => (
                <div className="extra-chip" key={f}>
                  <CheckIcon />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ RECIPES ═══ */}
        <section id="recipes">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-label light">Recipe showcase</p>
              <h2 className="section-title">What Irio can make</h2>
              <p className="section-sub">A taste of what&apos;s waiting inside the app.</p>
            </div>
            <RecipeShowcase />
          </div>
        </section>

        {/* ═══ HOW IT WORKS ═══ */}
        <section id="how">
          <div className="container how-container">
            <div className="how-left">
              <p className="section-label reveal">Simple by design</p>
              <h2 className="section-title reveal">
                From fridge to table
                <br />
                in minutes
              </h2>
              <div className="how-steps">
                <div className="how-step reveal" style={vars({ "--delay": "0s" })}>
                  <div className="step-num">1</div>
                  <div className="step-body">
                    <h4>Pick your ingredients</h4>
                    <p>
                      Tap what you have from 120 ingredients — search in English or Swahili (&quot;ndengu&quot;,
                      &quot;dhania&quot;). Irio remembers your pantry.
                    </p>
                  </div>
                </div>
                <div className="how-step reveal" style={vars({ "--delay": "0.1s" })}>
                  <div className="step-num">2</div>
                  <div className="step-body">
                    <h4>Irio does the thinking</h4>
                    <p>
                      Irio matches your pantry against 300+ Kenyan recipes right on your phone — instantly, even offline
                      — and respects your allergies. Nothing fits? Ask the AI chef for a custom recipe.
                    </p>
                  </div>
                </div>
                <div className="how-step reveal" style={vars({ "--delay": "0.2s" })}>
                  <div className="step-num">3</div>
                  <div className="step-body">
                    <h4>Cook with confidence</h4>
                    <p>
                      Step-by-step instructions with built-in countdown timers. Every step tells you exactly what to do
                      and when to wait.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="how-right reveal">
              <div className="phone-wrap">
                <div className="phone-frame">
                  <div className="phone-notch" />
                  <div className="phone-screen">
                    <div className="mini-appbar">
                      <span className="mini-appbar-title">Cook</span>
                      <div className="mini-tabs">
                        <span className="mini-tab active">Ingredients</span>
                        <span className="mini-tab">Recipes</span>
                      </div>
                    </div>
                    <div className="mini-search" />
                    <div className="mini-filters">
                      <span className="mf active">All</span>
                      <span className="mf">Grains</span>
                      <span className="mf">Proteins</span>
                    </div>
                    <div className="mini-ing-grid">
                      {[
                        ["Rice", true],
                        ["Onion", false],
                        ["Beef", true],
                        ["Tomato", false],
                        ["Garlic", true],
                        ["Oil", false],
                        ["Ginger", false],
                        ["Carrots", true],
                      ].map(([name, sel]) => (
                        <div key={name as string} className={sel ? "mi sel" : "mi"}>
                          {name}
                        </div>
                      ))}
                    </div>
                    <div className="mini-btn">Find Recipes (4 selected)</div>
                  </div>
                </div>
                <div className="phone-glow" />
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TRY IT ═══ */}
        <section id="try">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-label light">Try it right here</p>
              <h2 className="section-title">
                What can I cook
                <br />
                with what I have?
              </h2>
              <p className="section-sub">
                Pick your ingredients, choose a meal, and Irio&apos;s AI chef writes you a full recipe. No sign-up
                needed.
              </p>
            </div>
            <div id="tryIrio" className="ti-root">
              <TryIrio />
            </div>
          </div>
        </section>

        {/* ═══ SCREENSHOTS ═══ */}
        <section id="screenshots">
          <div className="container">
            <div className="section-header reveal">
              <p className="section-label">See it in action</p>
              <h2 className="section-title">
                Built for everyday
                <br />
                Kenyan kitchens
              </h2>
              <p className="section-sub">Bold, simple and fast — straight from the app.</p>
            </div>
            <div className="screens-grid">
              {SCREENSHOTS.map((s, i) => (
                <div
                  key={s.image}
                  className={"screen-wrap reveal" + (i % 3 === 1 ? " elevated" : "")}
                  style={vars({ "--delay": `${(i % 3) * 0.15}s` })}
                >
                  <div className="screen-frame">
                    <div className="screen-notch" />
                    <div className="screen-inner">
                      <img src={s.image} loading="lazy" decoding="async" alt={s.alt} />
                    </div>
                  </div>
                  <p className="screen-label">{s.label}</p>
                  <p className="screen-sub">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DOWNLOAD ═══ */}
        <section id="download">
          <div className="dl-glow" />
          <div className="dl-content">
            <div className="dl-logo reveal">
              <img src="/images/Irio.png" alt="Irio" />
            </div>
            <p className="section-label light reveal">Download now</p>
            <h2 className="dl-title reveal">Ready to eat better?</h2>
            <p className="dl-sub reveal">Free. No subscription. Just great Kenyan food, right on your phone.</p>
            <div className="dl-badges reveal">
              <span className="dl-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                </svg>
                Android APK
              </span>
              <span className="dl-badge">
                <CheckIcon strokeWidth={2} />
                Free forever
              </span>
              <span className="dl-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z" />
                </svg>
                Works offline
              </span>
            </div>
            <a href={APK_HREF} className="dl-btn reveal" download>
              <DownloadIcon size={20} />
              Download Irio — Free · {APK_SIZE}
            </a>
            <p className="dl-note reveal">
              Requires Android 7.0 or newer · Allow &quot;Install unknown apps&quot; for your browser when asked · Already
              have Irio? This installs as an update
            </p>
            <div className="ios-soon-wrap reveal">
              <AppleIcon width={13} height={16} />
              iOS version coming soon
            </div>
            <div className="dl-disclaimer reveal">
              <strong>Beta notice:</strong> Irio&apos;s recipes and nutrition estimates are still being reviewed, and
              AI-chef recipes are generated on request. Cooking times, quantities and steps are a helpful guide, not a
              guarantee — always use your own judgement in the kitchen and check ingredients against your allergies.{" "}
              <a href="/privacy">Privacy policy</a>.
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tagline />
    </>
  );
}
