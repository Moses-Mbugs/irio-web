/** Site footer. `tagline` adds the maker credit shown on the home page. */
export default function SiteFooter({ tagline = false }: { tagline?: boolean }) {
  return (
    <footer>
      <div className="footer-inner container">
        <a href="/" className="footer-logo">
          <img src="/images/Irio.png" alt="Irio" />
          <span>Irio</span>
        </a>
        <p className="footer-copy">
          © 2026 Irio &nbsp;·&nbsp; {tagline && <>Made by Moses for the Love of food &nbsp;·&nbsp; </>}
          <a href="/privacy">Privacy policy</a> &nbsp;·&nbsp; <a href="https://kudimbua.tech">kudimbua.tech</a>
        </p>
      </div>
    </footer>
  );
}
