import {
  personalInfo,
  socialLinks,
  footerContent,
  academy
} from '../data/portfolioData';

// Dynamically import footer background assets
const footerAssets = import.meta.glob(
  '../assets/footer/footer-bg.*',
  { eager: true, import: 'default' }
);

const getFooterBackground = () => {
  const assets = Object.values(footerAssets);
  return assets.length > 0 ? assets[0] : null;
};

const currentYear = new Date().getFullYear();

export default function Footer() {
  const bgImage = getFooterBackground();

  // Helper to extract social URL by network key
  const getSocialUrl = (key) => {
    if (!socialLinks) return '';
    if (typeof socialLinks === 'object' && !Array.isArray(socialLinks)) {
      return socialLinks[key] || '';
    }
    if (Array.isArray(socialLinks)) {
      const found = socialLinks.find(
        (item) =>
          item.id?.toLowerCase() === key ||
          item.label?.toLowerCase() === key ||
          item.name?.toLowerCase() === key
      );
      return found?.url || '';
    }
    return '';
  };

  const socialItems = [
    { id: 'instagram', name: 'Instagram', url: getSocialUrl('instagram') },
    { id: 'youtube', name: 'YouTube', url: getSocialUrl('youtube') },
    { id: 'linkedin', name: 'LinkedIn', url: getSocialUrl('linkedin') },
    { id: 'github', name: 'GitHub', url: getSocialUrl('github') }
  ].filter((item) => Boolean(item.url && item.url.trim() !== ''));

  const navLinks = footerContent?.navLinks || [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' }
  ];

  return (
    <footer
      className="relative min-h-screen w-full bg-[#050505] text-white flex flex-col justify-between px-6 md:px-16 pt-24 md:pt-32 pb-10 overflow-hidden"
      style={
        bgImage
          ? {
              backgroundImage: `url("${bgImage}")`,
              backgroundPosition: 'center bottom',
              backgroundSize: '160%',
              backgroundRepeat: 'no-repeat'
            }
          : {
              background:
                'radial-gradient(ellipse at bottom, rgba(120, 220, 40, 0.35) 0%, transparent 70%)'
            }
      }
    >
      {/* Black gradient overlay to keep top dark and text readable */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-transparent pointer-events-none select-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col justify-between flex-1 gap-14 sm:gap-16 md:gap-20">
        {/* TOP CONTENT: 2 Columns on Desktop, Stacked on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* LEFT: Connect label, Prominent Email, Navigation links */}
          <div className="flex flex-col items-start">
            <span className="text-xs uppercase tracking-widest text-[#9CA3AF] font-mono block mb-3">
              {footerContent?.connectLabel || 'Connect with me'}
            </span>
            <a
              href={`mailto:${personalInfo?.email || 'malviyachanchal12@gmail.com'}`}
              className="text-[clamp(1.4rem,4vw,3rem)] font-semibold text-white/95 hover:text-[#CCFF00] tracking-tight leading-tight block mb-6 transition-colors duration-300 break-all"
            >
              {personalInfo?.email || 'malviyachanchal12@gmail.com'}
            </a>

            <nav className="flex flex-wrap items-center gap-y-2 text-sm sm:text-base text-[#9CA3AF]">
              {navLinks.map((item, idx) => (
                <span
                  key={typeof item === 'string' ? item : item.label}
                  className="inline-flex items-center"
                >
                  <a
                    href={
                      typeof item === 'string'
                        ? `#${item.toLowerCase()}`
                        : item.href || `#${item.label?.toLowerCase()}`
                    }
                    className="hover:text-white transition-colors duration-200"
                  >
                    {typeof item === 'string' ? item : item.label}
                  </a>
                  {idx < navLinks.length - 1 && (
                    <span className="mx-2.5 text-zinc-600 select-none">·</span>
                  )}
                </span>
              ))}
            </nav>
          </div>

          {/* RIGHT: CTA Heading, Description Text & Button */}
          <div className="flex flex-col items-start md:items-end text-left md:text-right max-w-[480px] md:ml-auto">
            <h3 className="text-xl sm:text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white mb-3 leading-snug">
              {footerContent?.ctaHeading || "Let's build something"}
            </h3>
            <p className="text-sm sm:text-base text-[#9CA3AF] font-light leading-relaxed mb-6">
              {footerContent?.ctaText ||
                "Have a data challenge, an open analytics role, or want to discuss insights? Let's connect and build something impactful."}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm uppercase tracking-wider hover:bg-neutral-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg"
            >
              {footerContent?.ctaLabel || 'Get in touch'}
            </a>
          </div>
        </div>

        {/* SOCIAL LINKS ROW */}
        {socialItems.length > 0 && (
          <div className="w-full border-t border-white/10 pt-8 sm:pt-10">
            <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
              {socialItems.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg md:text-xl font-medium tracking-wide text-neutral-300 hover:text-[#CCFF00] transition-colors duration-200"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* HUGE BRAND TYPOGRAPHY */}
        <div className="w-full text-center my-auto py-6 sm:py-10 select-none overflow-hidden">
          <span className="text-[clamp(2.5rem,11.5vw,11.5rem)] font-black uppercase tracking-tighter leading-none text-white whitespace-nowrap block">
            {personalInfo?.brandName || 'CHANCHAL'}
          </span>
        </div>

        {/* BOTTOM ROW (Minimal) */}
        <div className="w-full border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#9CA3AF]">
          {/* Left: Copyright & TAP Academy Credit */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-center sm:text-left justify-center sm:justify-start">
            <span>
              © {currentYear} {personalInfo?.name || 'Chanchal Malviya'}. All
              Rights Reserved.
            </span>
            <span className="text-zinc-600 hidden sm:inline">·</span>
            <span className="text-neutral-400">
              Trained at{' '}
              <a
                href={academy?.url || 'https://thetapacademy.com/'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#CCFF00] underline underline-offset-4 transition-colors duration-200"
              >
                {academy?.name || 'TAP Academy'}
              </a>
            </span>
          </div>

          {/* Right: Policy Links */}
          <div className="flex items-center gap-6 text-xs sm:text-sm text-[#9CA3AF]">
            <a
              href={footerContent?.privacyHref || '#home'}
              className="hover:text-white transition-colors duration-200"
            >
              {footerContent?.privacyLabel || 'Privacy policy'}
            </a>
            <a
              href={footerContent?.termsHref || '#home'}
              className="hover:text-white transition-colors duration-200"
            >
              {footerContent?.termsLabel || 'Terms and conditions'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
