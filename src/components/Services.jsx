import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { servicesContent } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const [openIndex, setOpenIndex] = useState(null);
  const [, setIsMobile] = useState(false);

  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: -100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              once: true
            }
          }
        );
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const toggleRow = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const headingLines = servicesContent?.headingLines || ['WHAT I', 'CAN DO'];
  const items = servicesContent?.items || [];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full bg-[#050505] text-white px-6 md:px-12 py-24 md:py-32 overflow-hidden relative"
    >
      {/* Swiss Editorial Giant Header (Right-Aligned) */}
      <div className="w-full flex justify-end mb-16 md:mb-24">
        <div ref={headerRef} className="text-right ml-auto">
          <h2 className="font-black uppercase tracking-tighter leading-[0.85] select-none text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] bg-gradient-to-b from-white via-neutral-300 to-neutral-600 bg-clip-text text-transparent [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.6))]">
            {headingLines[0]}
            <br />
            {headingLines[1]}
          </h2>
        </div>
      </div>

      {/* Accordion List */}
      <div className="w-full border-t border-white/20">
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`w-full border-b border-white/20 transition-colors duration-300 ${
                isOpen
                  ? 'bg-[#CCFF00] text-black'
                  : 'bg-transparent text-white md:hover:bg-[#CCFF00] md:hover:text-black group'
              }`}
            >
              {/* Row Header Button */}
              <button
                type="button"
                onClick={() => toggleRow(index)}
                aria-expanded={isOpen}
                className="w-full py-8 md:py-12 flex items-center justify-between text-left cursor-pointer focus:outline-none"
              >
                {/* Number + Title */}
                <div className="flex items-baseline md:items-center gap-4 sm:gap-6 md:gap-12 min-w-0 pr-4">
                  <span
                    className={`w-12 sm:w-16 md:w-24 shrink-0 font-mono text-base md:text-2xl font-light transition-colors duration-300 ${
                      isOpen ? 'text-black font-medium' : 'text-neutral-400 md:group-hover:text-black'
                    }`}
                  >
                    {item.number}
                  </span>

                  <h3
                    className={`font-light tracking-tight text-lg sm:text-2xl md:text-5xl uppercase truncate md:overflow-visible transition-colors duration-300 ${
                      isOpen ? 'text-black font-normal' : 'text-white md:group-hover:text-black'
                    }`}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Minimalist Outlined Arrow */}
                <div className="shrink-0 pl-4">
                  <svg
                    viewBox="0 0 46 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`w-6 h-6 md:w-10 md:h-10 transition-all duration-300 transform ${
                      isOpen
                        ? 'text-black -rotate-45'
                        : 'text-[#CCFF00] md:group-hover:text-black rotate-45'
                    }`}
                  >
                    <path d="M2 12h42M34 3l10 9-10 9" />
                  </svg>
                </div>
              </button>

              {/* Smooth Grid-Rows Expansion */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 md:pb-12 pt-2">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pl-12 sm:pl-16 md:pl-24">
                      {/* Left Column: Capabilities List */}
                      <div className="md:col-span-6 flex flex-col gap-3">
                        {item.capabilities?.map((cap, capIdx) => (
                          <div key={capIdx} className="flex items-center gap-3">
                            <span
                              className={`w-2 h-2 shrink-0 transition-colors duration-300 ${
                                isOpen ? 'bg-black' : 'bg-[#CCFF00] md:group-hover:bg-black'
                              }`}
                            />
                            <span
                              className={`text-sm md:text-base font-light transition-colors duration-300 ${
                                isOpen ? 'text-black/90' : 'text-neutral-300 md:group-hover:text-black'
                              }`}
                            >
                              {cap}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Right Column: Description & Optional CTA */}
                      <div className="md:col-span-6 flex flex-col justify-between gap-6">
                        <p
                          className={`max-w-xl text-base md:text-lg font-light leading-relaxed transition-colors duration-300 ${
                            isOpen ? 'text-black/90' : 'text-neutral-300 md:group-hover:text-black'
                          }`}
                        >
                          {item.description}
                        </p>

                        {item.cta && (
                          <div className="pt-2">
                            <a
                              href={item.cta.href}
                              className="relative inline-flex items-center justify-center bg-black text-[#CCFF00] font-bold text-xs uppercase tracking-widest px-10 py-3 select-none hover:bg-neutral-900 transition-colors group/cta"
                            >
                              {/* 4 Tiny Technical Corner Marks */}
                              <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-black" />
                              <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-black" />
                              <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-black" />
                              <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-black" />
                              <span>{item.cta.label}</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
