import { FOOTER, SITE_CONFIG } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/6 py-12 md:py-16">
      <div className="container">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12 pb-12 border-b border-white/6">
          {/* Brand */}
          <div className="max-w-xs">
            <h3 className="font-serif text-3xl italic text-white mb-2">
              {SITE_CONFIG.name}
            </h3>
            <p className="text-sm text-white/40 leading-relaxed">
              {FOOTER.tagline}
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-3 gap-12">
            {/* Company */}
            <div>
              <h4 className="text-xs font-medium tracking-widestr uppercase text-white/30 mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                {FOOTER.links.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-xs font-medium tracking-widestr uppercase text-white/30 mb-4">
                Resources
              </h4>
              <ul className="space-y-3">
                {FOOTER.links.resources.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-xs font-medium tracking-widestr uppercase text-white/30 mb-4">
                Legal
              </h4>
              <ul className="space-y-3">
                {FOOTER.links.legal.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/25">{FOOTER.copyright}</p>

          {/* Social Links (placeholder) */}
          <div className="flex gap-6">
            <a
              href="https://alwgen.com"
              className="text-xs text-white/25 hover:text-white/60 transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://alwgen.com"
              className="text-xs text-white/25 hover:text-white/60 transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://alwgen.com"
              className="text-xs text-white/25 hover:text-white/60 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
