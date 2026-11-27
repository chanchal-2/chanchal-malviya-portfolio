import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo, aboutContent, skillRows } from '../data/portfolioData';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Safe portrait asset import
const aboutAssets = import.meta.glob('../assets/about/about-portrait.*', {
  eager: true,
  import: 'default'
});
const aboutPortrait = Object.values(aboutAssets)[0] || null;

export default function About() {
  const sectionRef = useRef(null);
  const desktopHeadingRef = useRef(null);
  const mobileHeadingRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const desktopHeadingEl = desktopHeadingRef.current;
    const mobileHeadingEl = mobileHeadingRef.current;
    const cardEl = cardRef.current;

    const ctx = gsap.context(() => {
      // 1. Heading ScrollTrigger Animations
      [desktopHeadingEl, mobileHeadingEl].forEach((headingEl) => {
        if (!headingEl) return;
        gsap.fromTo(
          headingEl,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingEl,
              start: 'top 85%',
              once: true
            }
          }
        );
      });

      // 2. Word-by-Word Reading / Scroll Reveal
      if (cardEl) {
        const words = cardEl.querySelectorAll('[data-word]');
        if (words.length > 0) {
          gsap.fromTo(
            words,
            { color: '#52525b', opacity: 0.2 },
            {
              color: (i, el) => (el.dataset.highlight === 'true' ? '#ffffff' : '#d4d4d8'),
              opacity: 1,
              stagger: 0.1,
              ease: 'none',
              scrollTrigger: {
                trigger: cardEl,
                start: 'top 85%',
                end: 'bottom 50%',
                scrub: true
              }
            }
          );
        }
      }
    }, sectionEl);

    // Refresh layout calculations for accurate ScrollTrigger metrics
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      ctx.revert();
      window.removeEventListener('load', handleLoad);
      clearTimeout(refreshTimer);
    };
  }, []);

  // Split paragraph into words with highlight flags
  const paragraphWords = (aboutContent.paragraph || '').split(/\s+/).map((word, index) => {
    const cleanWord = word.replace(/^[^\w]+|[^\w]+$/g, '').toLowerCase();
    const isHighlighted = (aboutContent.highlights || []).some(
      (h) => h.toLowerCase() === cleanWord
    );

    return (
      <span
        key={index}
        data-word
        data-highlight={isHighlighted ? 'true' : undefined}
        className={`inline-block mr-[0.28em] transition-colors ${
          isHighlighted ? 'font-semibold' : ''
        }`}
        style={{ color: '#52525b', opacity: 0.2 }}
      >
        {word}
      </span>
    );
  });

  // Helper to render duplicated items repeated 3 times per half
  const renderMarqueeHalf = (items) => {
    const repeated = [...items, ...items, ...items];
    return repeated.map((item, idx) => (
      <span key={idx} className="inline-flex items-center">
        <span>{item}</span>
        <span className="mx-3 sm:mx-4 md:mx-6 text-zinc-700 font-bold">·</span>
      </span>
    ));
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full bg-[#050505] text-white overflow-hidden relative"
    >
      {/* Intro Main Area */}
      <div className="min-h-screen max-w-[1280px] mx-auto px-6 md:px-12 py-20 md:py-32 flex flex-col justify-center">
        {/* Mobile Heading (centered above content) */}
        <h2
          ref={mobileHeadingRef}
          className="block md:hidden font-black uppercase leading-[0.85] tracking-tighter text-[18vw] sm:text-[8rem] text-center bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.6))] mb-10 select-none"
        >
          {aboutContent.heading || 'Intro'}
        </h2>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait */}
          <div className="md:col-span-5 lg:col-span-4 flex justify-center md:justify-start">
            <div className="w-[190px] sm:w-[220px] md:w-[250px] lg:w-[260px] flex items-center justify-center">
              {aboutPortrait ? (
                <img
                  src={aboutPortrait}
                  alt="Chanchal Malviya — Data Analyst, TAP Academy student"
                  className="w-full h-auto object-contain [filter:drop-shadow(0_30px_50px_rgba(0,0,0,0.7))] select-none"
                />
              ) : (
                <div className="w-full aspect-[4/5] border border-white/10 rounded-2xl flex items-center justify-center text-xs font-mono text-neutral-500 uppercase">
                  [Portrait Placeholder]
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Heading (desktop) + Glass About Card */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-start">
            {/* Desktop Heading */}
            <h2
              ref={desktopHeadingRef}
              className="hidden md:block font-black uppercase leading-[0.85] tracking-tighter text-[8rem] lg:text-[11rem] bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.6))] mb-6 select-none"
            >
              {aboutContent.heading || 'Intro'}
            </h2>

            {/* Glass About Card */}
            <div
              ref={cardRef}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[28px] shadow-2xl shadow-black/80 p-6 md:p-10 hover:bg-white/[0.08] transition-colors duration-500"
            >
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4 text-center md:text-left">
                {aboutContent.greeting || `Hey, I'm ${personalInfo.name}.`}
              </h3>
              <p className="text-base md:text-[20px] font-light leading-relaxed text-center md:text-left">
                {paragraphWords}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Skills Marquee */}
      {skillRows && skillRows.length > 0 && (
        <div className="w-full bg-[#030303] border-t border-white/5 py-8 md:py-12 overflow-hidden">
          <div className="flex flex-col gap-4 md:gap-6">
            {skillRows.slice(0, 4).map((row, index) => {
              const isMovingRight = index % 2 === 0; // Rows 1 & 3 move Left -> Right
              const marqueeClass = isMovingRight ? 'marquee-right' : 'marquee-left';

              return (
                <div
                  key={index}
                  className="relative w-full overflow-hidden py-2"
                >
                  {/* Pinned Label with gradient fade */}
                  <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center pl-6 md:pl-12 pr-12 bg-gradient-to-r from-[#030303] via-[#030303]/90 to-transparent pointer-events-none">
                    <span className="text-white font-mono uppercase text-xs md:text-sm tracking-[0.3em] font-semibold">
                      {row.label}
                    </span>
                  </div>

                  {/* Marquee Track (two identical halves) */}
                  <div className="flex w-max overflow-hidden">
                    <div className={`flex shrink-0 items-center ${marqueeClass}`}>
                      {/* Half 1 */}
                      <div className="flex items-center text-zinc-500 font-medium tracking-widest text-[14px] md:text-[18px] uppercase select-none whitespace-nowrap pl-28 sm:pl-36">
                        {renderMarqueeHalf(row.items)}
                      </div>
                      {/* Half 2 (aria-hidden copy) */}
                      <div
                        aria-hidden="true"
                        className="flex items-center text-zinc-500 font-medium tracking-widest text-[14px] md:text-[18px] uppercase select-none whitespace-nowrap pl-28 sm:pl-36"
                      >
                        {renderMarqueeHalf(row.items)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
