import HeroBG from "./HeroBG";

const footerSections = [
  {
    heading: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap"],
  },
  {
    heading: "Company",
    links: ["About", "Blog", "Careers", "Press", "Contact"],
  },
  {
    heading: "Legal",
    links: ["Privacy", "Terms", "Security", "SOC 2", "GDPR"],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        background:
          "linear-gradient(160deg, #D5EEE3 0%, #F3F8F5 40%, #E4F3EC 100%)",
      }}
      className="relative border-t border-border px-[5%] pt-14 pb-9"
    >
      <HeroBG />
      <div className="max-w-[1100px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-9 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-accent to-accentDark flex items-center justify-center flex-shrink-0">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 12L6 7L9 10L13 4"
                    stroke="#fff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-display font-black text-[17px] text-textMain tracking-tight">
                Vaultix
              </span>
            </div>

            <p className="text-[13px] text-muted leading-[1.7] max-w-[240px] mb-5">
              Real-time financial intelligence for modern finance teams. From
              seed to IPO.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {["𝕏", "in", "⌂"].map((icon) => (
                <div
                  key={icon}
                  className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center text-[13px] text-muted cursor-pointer hover:border-borderStrong hover:text-textMain transition-all duration-200"
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map(({ heading, links }) => (
            <div key={heading}>
              <p className="text-[11px] font-bold text-textMain uppercase tracking-[0.08em] mb-4">
                {heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[13px] text-muted hover:text-textMain transition-colors duration-200"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-muted">
            © 2025 Vaultix, Inc. All rights reserved.
          </p>
          <div className="bg-accentLight border border-borderStrong rounded-md px-3 py-1 text-[11px] text-accentDark font-bold">
            ● System operational
          </div>
        </div>
      </div>
    </footer>
  );
}
