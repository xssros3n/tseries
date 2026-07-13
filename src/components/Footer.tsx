export default function Footer() {
  const year = new Date().getFullYear();

  const columns = [
    {
      title: "Videos",
      links: ["Kids Hut", "Bollywood Classics", "Bhakti Sagar", "Apna Punjab", "Pop Chartbusters", "Regional"],
    },
    {
      title: "Music",
      links: ["Bollywood", "Punjabi", "Regional", "Devotional", "Bhojpuri", "Pop"],
    },
    {
      title: "Company",
      links: ["About Us", "Movie Production", "Careers", "News", "Scheme of Merger"],
    },
    {
      title: "Support",
      links: ["Contact Us", "Privacy Policy", "Terms & Conditions", "Help / FAQs", "Public Notice"],
    },
  ];

  return (
    <footer className="relative z-10 border-t border-dark-border bg-dark-surface">
      <div className="mx-auto max-w-[1440px] px-8 py-20 md:px-12 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <img src="/tseries-logo.png" alt="T-Series" className="mb-5 h-8 w-auto" />
            <p className="max-w-xs text-sm leading-relaxed text-gray-500">
              India&apos;s No.1 Music Label — bringing the rhythm of India to the world since 1983.
            </p>
            <p className="mt-4 font-display text-lg italic leading-relaxed text-gray-600">
              &ldquo;Music can change the world&rdquo;
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-600 transition-colors hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-dark-border pt-8 md:flex-row">
          <p className="text-xs text-gray-600">
            Copyright &copy; {year} T-Series Pvt. Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {[
              { label: "Facebook", href: "https://www.facebook.com/tseriesmusic" },
              { label: "Twitter", href: "https://twitter.com/TSeries" },
              { label: "YouTube", href: "https://www.youtube.com/user/tseries" },
              { label: "Instagram", href: "https://instagram.com/tseries.official" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-600 transition-colors hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
