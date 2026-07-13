export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <img
            src="/tseries-logo.png"
            alt="T-Series"
            style={{ height: 32, width: "auto" }}
          />
          <p>
            India&apos;s largest music label &amp; film production company.
            Bringing the rhythm of a billion stories to the world.
          </p>
          <div className="footer-quote">"The Sound of a Billion Stories"</div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <ul>
            <li><a href="/music">Music</a></li>
            <li><a href="/videos">Videos</a></li>
            <li><a href="/artists">Artists</a></li>
            <li><a href="/news">News</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/careers">Careers</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Copyright</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Connect</h4>
          <ul>
            <li><a href="https://www.youtube.com/user/tseries" target="_blank" rel="noopener noreferrer">YouTube</a></li>
            <li><a href="https://instagram.com/tseries.official" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://twitter.com/TSeries" target="_blank" rel="noopener noreferrer">Twitter</a></li>
            <li><a href="https://www.facebook.com/tseries" target="_blank" rel="noopener noreferrer">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} T-Series. All rights reserved.</p>
        <div className="footer-social">
          <a href="https://www.youtube.com/user/tseries" target="_blank" rel="noopener noreferrer">YT</a>
          <a href="https://instagram.com/tseries.official" target="_blank" rel="noopener noreferrer">IG</a>
          <a href="https://twitter.com/TSeries" target="_blank" rel="noopener noreferrer">X</a>
          <a href="https://www.facebook.com/tseries" target="_blank" rel="noopener noreferrer">FB</a>
        </div>
      </div>
    </footer>
  );
}
