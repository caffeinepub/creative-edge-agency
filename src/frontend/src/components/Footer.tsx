import {
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const services = [
  "Social Media Creatives",
  "Video Editing",
  "Logo & Visiting Card",
  "Thumbnail Design",
  "Banners & Posters",
  "Meta Ads",
  "Social Media Account Handling",
  "Branding & Promotions",
  "Digital Printing",
];

const socialLinks = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Youtube, label: "YouTube" },
];

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "oklch(0.08 0.02 240)" }}>
      {/* Main footer */}
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[oklch(0.75_0.18_200)] to-[oklch(0.55_0.22_290)]" />
                <span className="relative text-white font-black text-lg">
                  CE
                </span>
              </div>
              <div>
                <span className="font-black text-foreground text-sm tracking-widest uppercase block leading-tight">
                  CREATIVE
                </span>
                <span className="text-cyan font-black text-sm tracking-widest uppercase block leading-tight">
                  EDGE
                </span>
              </div>
            </div>
            <p className="text-gray-body text-sm leading-relaxed max-w-xs">
              Your creative partner for stunning visuals, powerful branding, and
              results-driven digital marketing.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="https://creativeedge.in"
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-cyan transition-colors"
                  style={{
                    background: "oklch(0.15 0.025 240)",
                    border: "1px solid oklch(0.22 0.03 240)",
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-foreground font-bold text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["Home", "Services", "Why Us", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    onClick={() =>
                      scrollTo(`#${link.toLowerCase().replace(" ", "-")}`)
                    }
                    className="text-gray-body text-sm hover:text-cyan transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity -ml-1"
                    />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-bold text-sm uppercase tracking-widest mb-5">
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.slice(0, 6).map((s) => (
                <li key={s}>
                  <span className="text-gray-body text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        className="border-t border-card py-5"
        style={{ borderColor: "oklch(0.18 0.03 240)" }}
      >
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Creative Edge. All rights reserved.</span>
          <span>
            Built with <span className="text-cyan">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
