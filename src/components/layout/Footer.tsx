export default function Footer() {
  return (
    <footer id="about" className="relative z-10 border-t border-dark-border bg-dark-surface">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 lg:px-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <a href="/" className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-brand text-sm font-black text-white">T</span>
              <span className="font-display text-2xl uppercase tracking-wider">T-Series</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              India&apos;s No.1 Music Label company, believes in bringing the world close together through its music.
            </p>
            <p className="mt-3 text-xs italic text-gray-500">
              &quot;Music can change the world&quot;
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Videos</h4>
            <ul className="space-y-3">
              {['Kids Hut', 'Bollywood Classics', 'Bhakti Sagar', 'Apna Punjab', 'Pop Chartbusters', 'Regional'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Music</h4>
            <ul className="space-y-3">
              {['Bollywood', 'Punjabi', 'Regional', 'Devotional', 'Bhojpuri', 'Pop'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Movie Production', 'Careers', 'News', 'Scheme of Merger'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400">Support</h4>
            <ul className="space-y-3">
              {['Contact Us', 'Privacy Policy', 'Terms & Conditions', 'Help / FAQs', 'Public Notice'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 transition-colors hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-dark-border pt-8 sm:flex-row">
          <p className="text-xs text-gray-500">
            Copyright &copy; {new Date().getFullYear()} T-Series Pvt. Ltd. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            {[
              { label: 'Facebook', href: 'https://www.facebook.com/tseriesmusic' },
              { label: 'Twitter', href: 'https://twitter.com/TSeries' },
              { label: 'YouTube', href: 'https://www.youtube.com/user/tseries' },
              { label: 'Instagram', href: 'https://instagram.com/tseries.official' },
              { label: 'Snapchat', href: 'https://www.snapchat.com/@tseriesonsnap' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-500 transition-colors hover:text-white"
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
