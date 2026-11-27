import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { personalInfo, heroContent } from '../data/portfolioData';

// Load hero portrait asset safely
const heroAssets = import.meta.glob('../assets/hero/hero-portrait.*', {
  eager: true,
  import: 'default'
});
const heroPortrait = Object.values(heroAssets)[0] || null;

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const getRandomChar = () => LETTERS[Math.floor(Math.random() * LETTERS.length)];

export default function Hero() {
  const brandName = (personalInfo.brandName || 'CHANCHAL').toUpperCase();
  const finalWord = (heroContent.finalWord || 'PORTFOLIO').toUpperCase();

  const [displayText, setDisplayText] = useState(brandName);

  const typographyRef = useRef(null);
  const personRef = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    // Copy refs to local variables for safe cleanup
    const typographyEl = typographyRef.current;
    const personEl = personRef.current;
    const subtitleEl = subtitleRef.current;
    const controlsEl = controlsRef.current;

    // Initial GSAP setup: center typography and hide person & controls
    document.body.style.overflow = 'hidden';
    gsap.set(typographyEl, { top: '50%', xPercent: -50, yPercent: -50 });
    gsap.set(personEl, { y: '100vh' });
    gsap.set([subtitleEl, controlsEl], { opacity: 0, y: 50 });

    let scrambleInterval = null;
    let lockInterval = null;
    let waitTimer = null;
    let pauseTimer = null;
    let tl = null;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const runTimeline = () => {
      const isMobile = window.innerWidth < 768;
      const targetTop = isMobile ? '20%' : '45%';

      if (prefersReducedMotion) {
        gsap.set(typographyEl, { top: targetTop });
        gsap.set(personEl, { y: 0 });
        gsap.set([subtitleEl, controlsEl], { opacity: 1, y: 0 });
        document.body.style.overflow = 'auto';
        return;
      }

      tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = 'auto';
        }
      });

      tl.to(
        typographyEl,
        {
          top: targetTop,
          duration: 1.5,
          ease: 'power3.inOut'
        },
        0
      )
        .to(
          personEl,
          {
            y: 0,
            duration: 1.5,
            ease: 'power3.out'
          },
          0
        )
        .to(
          [subtitleEl, controlsEl],
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            stagger: 0.2
          },
          0.3
        );
    };

    const startScramble = () => {
      let lockedCount = 0;

      // Scramble interval updating unresolved positions every 50ms
      scrambleInterval = setInterval(() => {
        let result = '';
        for (let i = 0; i < finalWord.length; i++) {
          if (i < lockedCount) {
            result += finalWord[i];
          } else {
            result += getRandomChar();
          }
        }
        setDisplayText(result);
      }, 50);

      // Lock in one more letter from the left every 100ms
      lockInterval = setInterval(() => {
        lockedCount++;
        if (lockedCount >= finalWord.length) {
          clearInterval(scrambleInterval);
          clearInterval(lockInterval);
          setDisplayText(finalWord);

          // Pause briefly (0.4s) before starting the GSAP timeline
          pauseTimer = setTimeout(() => {
            runTimeline();
          }, 400);
        }
      }, 100);
    };

    const startSequence = () => {
      // Wait about 1 second after load
      waitTimer = setTimeout(() => {
        startScramble();
      }, 1000);
    };

    // Preload image before starting sequence
    if (heroPortrait) {
      const img = new Image();
      img.src = heroPortrait;
      if (img.complete) {
        startSequence();
      } else {
        img.onload = () => startSequence();
        img.onerror = () => startSequence();
      }
    } else {
      startSequence();
    }

    return () => {
      if (scrambleInterval) clearInterval(scrambleInterval);
      if (lockInterval) clearInterval(lockInterval);
      if (waitTimer) clearTimeout(waitTimer);
      if (pauseTimer) clearTimeout(pauseTimer);
      if (tl) tl.kill();
      gsap.killTweensOf([typographyEl, personEl, subtitleEl, controlsEl]);
      document.body.style.overflow = 'auto';
    };
  }, [finalWord]);

  // Split role for styling (first word bold, rest light italic)
  const roleText = personalInfo.role || 'Creative Developer';
  const spaceIndex = roleText.indexOf(' ');
  const firstRoleWord = spaceIndex !== -1 ? roleText.slice(0, spaceIndex) : roleText;
  const restRoleWords = spaceIndex !== -1 ? roleText.slice(spaceIndex + 1) : '';

  return (
    <header
      id="home"
      className="min-h-screen w-full relative overflow-hidden bg-[#000000] [background:radial-gradient(circle_at_center,#1c1c1f_0%,#000000_100%)] select-none"
    >
      {/* Subtle black overlay with backdrop blur */}
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px] pointer-events-none z-0" />

      {/* Main Typography (behind the person, z-10) */}
      <div
        ref={typographyRef}
        className="absolute left-1/2 w-full text-center z-10 px-4 pointer-events-none"
      >
        <h1
          aria-label={`${brandName} ${finalWord}`}
          className="m-0 p-0"
        >
          <span
            aria-hidden="true"
            className="block text-[16vw] md:text-[10rem] 2xl:text-[14rem] font-black uppercase leading-none tracking-tighter select-none bg-gradient-to-b from-[#ffffff] via-[#d4d4d8] to-[#52525b] bg-clip-text text-transparent [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.6))]"
          >
            {displayText}
          </span>
        </h1>
      </div>

      {/* Person Hero Image Cut-out (z-20) */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none flex justify-center items-end">
        <div ref={personRef} className="flex justify-center items-end">
          {heroPortrait ? (
            <img
              src={heroPortrait}
              alt={personalInfo.name}
              className="h-auto w-auto max-h-[88vh] max-w-[72vw] md:max-w-[500px] xl:max-w-[650px] object-contain select-none [filter:drop-shadow(0_15px_30px_rgba(0,0,0,0.8))]"
            />
          ) : (
            <div className="text-xs font-mono text-neutral-500 uppercase pb-10">
              [Portrait Cutout Placeholder]
            </div>
          )}
        </div>
      </div>

      {/* Subtitle and Contact Controls (z-30) */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col md:flex-row items-center md:items-end justify-between gap-5 md:gap-0 px-6 md:px-[8%] pb-10 md:pb-[8%] z-30 pointer-events-auto">
        {/* Subtitle */}
        <div ref={subtitleRef} className="text-center md:text-left">
          <p className="text-neutral-200 text-base sm:text-xl md:text-[2.5rem] lg:text-[3.5rem] md:leading-tight [text-shadow:0_4px_16px_rgba(0,0,0,0.8)]">
            <span className="font-bold">{firstRoleWord}</span>{' '}
            <span className="font-light italic">{restRoleWords}</span>
          </p>
        </div>

        {/* Contact Controls */}
        <div ref={controlsRef} className="flex items-center gap-4">
          {/* Circular icon button */}
          <a
            href={heroContent.contactHref || '#contact'}
            className="h-12 w-12 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:border-white/40 hover:bg-black/50 group"
            aria-label="Contact"
          >
            <svg
              className="w-5 h-5 text-white transition-transform duration-300 group-hover:rotate-45"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>

          {/* Pill button */}
          <a
            href={heroContent.contactHref || '#contact'}
            className="rounded-full backdrop-blur-md bg-black/40 border border-white/20 px-8 py-3 text-sm font-medium tracking-wider text-white uppercase transition-all duration-300 hover:bg-black/60 hover:border-white/40 flex items-center justify-center"
          >
            {heroContent.ctaLabel || 'Contact'}
          </a>
        </div>
      </div>
    </header>
  );
}
