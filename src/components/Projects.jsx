import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectsContent } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Eagerly import all project preview assets
const projectAssets = import.meta.glob(
  '../assets/projects/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, import: 'default' }
);

const getProjectImage = (id) => {
  for (const [path, asset] of Object.entries(projectAssets)) {
    if (path.includes(`/${id}.`)) {
      return asset;
    }
  }
  return null;
};

export default function Projects({ onCtaClick }) {
  const sectionRef = useRef(null);
  const [activeModal, setActiveModal] = useState(null);

  // Close modal on Escape and prevent background scrolling while open
  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModal(null);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeModal]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const rows = sectionEl.querySelectorAll('[data-project-row]');

      rows.forEach((row) => {
        const img = row.querySelector('[data-project-img]');
        const content = row.querySelectorAll('[data-project-content]');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
            once: true
          }
        });

        if (img) {
          tl.fromTo(
            img,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
          );
        }

        if (content && content.length > 0) {
          tl.fromTo(
            content,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 },
            img ? '-=0.7' : 0
          );
        }
      });
    }, sectionEl);

    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    return () => {
      ctx.revert();
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  // Helper to parse asterisks into lowercase light italic serif gray accent words
  const renderTitleLine = (line) => {
    const parts = line.split(/(\*[^*]+\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('*') && part.endsWith('*')) {
        const text = part.slice(1, -1);
        return (
          <span
            key={index}
            className="font-[family-name:var(--font-serif-accent)] font-light italic text-[#9CA3AF] lowercase tracking-normal inline-block ml-1.5"
          >
            {text}
          </span>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  const items = projectsContent?.items || [];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-full bg-[#050505] text-white px-6 md:px-16 pt-20 pb-24 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-16 md:pb-24 border-b border-white/20 mb-20 md:mb-32">
          {/* Left Column: Giant Title */}
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none select-none">
              <span className="bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent block sm:inline">
                {projectsContent?.headingMain || 'Selected'}
              </span>{' '}
              <span className="font-[family-name:var(--font-serif-accent)] font-light italic text-[#9CA3AF] lowercase tracking-normal">
                {projectsContent?.headingAccent || 'work'}
              </span>
            </h2>
          </div>

          {/* Right Column: Description + Read More Button */}
          <div className="flex flex-col items-start md:items-end text-left md:text-right max-w-[400px]">
            <p className="text-sm sm:text-base text-[#9CA3AF] font-light leading-relaxed mb-4">
              {projectsContent?.description}
            </p>
            {projectsContent?.readMore && (
              <a
                href={projectsContent.readMore.href}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#CCFF00] text-black font-semibold text-xs uppercase tracking-wider border border-[#CCFF00] hover:bg-[#b8e600] hover:border-[#b8e600] transition-colors duration-300"
              >
                {projectsContent.readMore.label}
              </a>
            )}
          </div>
        </header>

        {/* Project List (Alternating Editorial Layout, No Cards) */}
        <div className="flex flex-col gap-24 md:gap-40">
          {items.map((project, index) => {
            const isEven = index % 2 === 0;
            const imgSrc = getProjectImage(project.id);

            const primaryUrl = project.primaryCta?.url || project.liveUrl || '#';
            const primaryLabel = project.primaryCta?.label || 'LIVE DEMO ↗';

            const secondaryUrl = project.secondaryCta?.url || project.githubUrl;
            const secondaryLabel = project.secondaryCta?.label || 'GITHUB';
            const showSecondary = Boolean(secondaryUrl);

            return (
              <div
                key={project.id}
                id={project.id}
                data-project-row
                className="group grid grid-cols-1 md:grid-cols-12 md:gap-x-12 lg:md:gap-x-16 items-center scroll-mt-24"
              >
                {/* 1. Head Block (Number + Title) */}
                <div
                  data-project-content
                  className={`order-1 ${
                    isEven
                      ? 'md:col-start-8 md:col-end-13 md:row-start-1 md:self-end'
                      : 'md:col-start-1 md:col-end-6 md:row-start-1 md:self-end'
                  }`}
                >
                  <span className="text-[#CCFF00] font-bold text-sm uppercase tracking-[0.3em] block mb-2">
                    {project.number}
                  </span>
                  <h3 className="text-[clamp(1.9rem,6vw,4rem)] font-extrabold uppercase tracking-tight leading-[1.05] text-white">
                    {project.title.map((line, lIdx) => (
                      <span key={lIdx} className="block">
                        {renderTitleLine(line)}
                      </span>
                    ))}
                  </h3>
                </div>

                {/* 2. Image Block (Middle on Mobile, Left/Right alternating on Desktop) */}
                <div
                  data-project-img
                  className={`order-2 my-6 md:my-0 ${
                    isEven
                      ? 'md:col-start-1 md:col-end-8 md:row-start-1 md:row-end-3'
                      : 'md:col-start-6 md:col-end-13 md:row-start-1 md:row-end-3'
                  }`}
                >
                  <div className="overflow-hidden rounded-[4px] aspect-[16/10] bg-zinc-900 w-full relative border border-white/10 group/img">
                    {imgSrc ? (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveModal({
                            src: imgSrc,
                            alt: `${project.number} — ${project.fullTitle || project.title.join(' ')}`,
                            title: project.fullTitle || project.title.join(' ')
                          })
                        }
                        className="w-full h-full relative block text-left cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/50"
                        aria-label={`View full resolution screenshot for ${project.fullTitle || project.title.join(' ')}`}
                      >
                        <img
                          src={imgSrc}
                          alt={`${project.number} — ${project.title.join(' ')}`}
                          loading="lazy"
                          className="w-full h-full object-cover object-top opacity-90 group-hover/img:scale-105 group-hover/img:opacity-100 transition-all duration-700 ease-out"
                        />
                        {/* Enlarge overlay badge on hover */}
                        <div className="absolute bottom-3 right-3 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/80 backdrop-blur-sm border border-white/20 text-[11px] font-mono text-white">
                          <svg
                            className="w-3.5 h-3.5 text-[#CCFF00]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                            />
                          </svg>
                          <span>Enlarge</span>
                        </div>
                      </button>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 flex flex-col items-center justify-center p-6 text-center">
                        <span className="text-[#CCFF00] font-mono text-sm tracking-[0.3em] uppercase mb-2">
                          {project.number}
                        </span>
                        <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                          {project.id} // PREVIEW
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Body Block (Technologies + Description + Action Buttons) */}
                <div
                  data-project-content
                  className={`order-3 ${
                    isEven
                      ? 'md:col-start-8 md:col-end-13 md:row-start-2 md:self-start md:pt-6'
                      : 'md:col-start-1 md:col-end-6 md:row-start-2 md:self-start md:pt-6'
                  }`}
                >
                  {/* Technology Tags */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-white/5 text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-sm sm:text-base text-[#9CA3AF] font-light leading-[1.7] max-w-[500px] mb-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {/* Primary Action Button */}
                    <a
                      href={primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        onCtaClick &&
                        onCtaClick(
                          primaryLabel.toLowerCase().includes('notebook')
                            ? 'notebook'
                            : 'live',
                          project
                        )
                      }
                      className="rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 inline-flex items-center justify-center bg-[#CCFF00] text-black border border-[#CCFF00] hover:bg-[#b8e600] hover:border-[#b8e600]"
                    >
                      {primaryLabel}
                    </a>

                    {/* Secondary Action Button (GitHub) */}
                    {showSecondary && (
                      <a
                        href={secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          onCtaClick && onCtaClick('github', project)
                        }
                        className="rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 inline-flex items-center justify-center gap-2 bg-transparent text-white border border-white/30 hover:bg-white hover:text-black hover:border-white"
                      >
                        <svg
                          className="w-4 h-4 fill-current"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                        <span>{secondaryLabel}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModal.title}
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 md:p-8"
        >
          <div
            className="w-full max-w-6xl flex items-center justify-between pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h4 className="text-sm sm:text-base font-bold tracking-wide text-white">
                {activeModal.title}
              </h4>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Press <kbd className="px-1.5 py-0.5 bg-neutral-800 rounded border border-white/10 text-neutral-300">Esc</kbd> or click outside to close
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close modal"
              className="p-2 rounded-full border border-white/20 text-white hover:text-[#CCFF00] hover:border-[#CCFF00] transition-colors duration-200 focus:outline-none"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div
            className="relative max-w-6xl max-h-[82vh] overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-neutral-950 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeModal.src}
              alt={activeModal.alt}
              className="w-auto h-auto max-w-full max-h-[82vh] object-contain rounded"
            />
          </div>
        </div>
      )}
    </section>
  );
}
