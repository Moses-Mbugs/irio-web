import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import "./privacy.css";

export const metadata: Metadata = {
  title: "Privacy Policy — Irio",
  description: "How the Irio app handles your data: what we collect, why, and how to delete your account.",
};

export default function PrivacyPage() {
  return (
    <>
      <main className="policy">
        <div className="container">
          <a className="back" href="/">
            ← Back to Irio
          </a>
          <article className="policy-card">
            <span className="section-label">Privacy policy</span>
            <h1>Your kitchen, your data</h1>
            <p className="updated">Last updated: 4 October 2026</p>
    
            <p>Irio is a Kenyan cooking app that suggests recipes from what you have at home. This policy explains what information the Irio app collects, why, where it goes, and how you can delete it. It applies to the Irio Android app and the Irio web app.</p>
    
            <div className="callout">
              <p><strong>The short version:</strong> your pantry, favourites, cooking history and meal plans stay on your phone. We store your account (name and email) so you can sign in. We have no ads, no analytics trackers, and we never sell your data.</p>
            </div>
    
            <h2>What stays on your device</h2>
            <p>The things you do in Irio every day are stored only on your phone (or in your browser, on the web app) and are <strong>not sent to us</strong>:</p>
            <ul>
              <li>Your pantry (the ingredients you have)</li>
              <li>Favourite recipes and recipes you saved</li>
              <li>Your cooking history and streak</li>
              <li>Meal plans and shopping lists</li>
              <li>Your preferences: diet, allergies, household size, cuisine and layout</li>
            </ul>
            <p>Recipe matching runs on your device, so searching for recipes does not send your ingredients anywhere. If a different account signs in on the same phone, the previous account's on-device data is cleared.</p>
    
            <h2>What we collect</h2>
            <p><strong>Your account.</strong> When you sign up we store your name, email address and password. Passwords are stored securely hashed by our authentication provider; we never see them. We use your email only to let you sign in, confirm your account and reset your password.</p>
            <p><strong>Feedback you send.</strong> If you use "Send feedback", we store your message, the category you chose, your optional rating, the app version and your device type (for example Android). Your email is attached <strong>only if you tick "You can email me about this"</strong>.</p>
            <p><strong>The AI chef (optional).</strong> When nothing in our recipe catalogue matches, or when you ask for a custom AI recipe, the app sends the names of the ingredients you selected, your diet and allergy settings, your household size and cuisine preference to our server, which asks an AI model through OpenRouter to write a recipe. We do not send your name or email to the AI provider. To prevent abuse we keep a record of which account made an AI request and when; these records are deleted automatically after 30 days.</p>
    
            <h2>Who processes your data</h2>
            <ul>
              <li><strong>Supabase</strong> hosts our accounts database, feedback and server functions.</li>
              <li><strong>OpenRouter</strong> and the AI model provider it routes to generate AI recipes, only when you use the AI chef, and only from the information listed above.</li>
            </ul>
            <p>We do not sell, rent or share your personal information with advertisers or data brokers.</p>
    
            <h2>Delete your account</h2>
            <p>You can delete your account at any time:</p>
            <ul>
              <li><strong>In the app:</strong> go to <strong>Me → Delete my account</strong>. This permanently deletes your account, your feedback and your AI request records from our servers, and clears all Irio data on that device.</li>
              <li><strong>Without the app:</strong> email us at <a href="mailto:mbuguam323@gmail.com">mbuguam323@gmail.com</a> from the address you signed up with, with the subject "Delete my Irio account". We will delete your account and associated data within 30 days and confirm by email.</li>
            </ul>
            <p>On-device data can also be removed at any time by uninstalling the app or clearing its storage.</p>
    
            <h2>Age and alcohol</h2>
            <p>Irio is not directed at children under 13. Some drink recipes contain alcohol; these are marked 18+ and are intended for adults of legal drinking age. You can hide them in your preferences ("No alcohol").</p>
    
            <h2>Recipes and nutrition</h2>
            <p>Recipe nutrition values are estimates and have not been reviewed by a dietitian. Always check ingredients against your own allergies; allergen filters depend on the information in our recipe catalogue.</p>
    
            <h2>Security</h2>
            <p>Data sent between the app and our servers is encrypted in transit. Our database only allows each user to add their own feedback; nobody can read other people's data through the app.</p>
    
            <h2>Changes</h2>
            <p>If we change this policy we will update the date at the top of this page, and tell you in the app for significant changes.</p>
    
            <h2>Contact</h2>
            <p>Questions about your data? Email <a href="mailto:mbuguam323@gmail.com">mbuguam323@gmail.com</a>.</p>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
