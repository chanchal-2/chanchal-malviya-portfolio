import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import emailjs from '@emailjs/browser';
import {
  personalInfo,
  socialLinks,
  contactContent,
  emailjsConfig
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const formRef = useRef(null);
  const submitBtnRef = useRef(null);
  const timerRef = useRef(null);

  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  // Clean up any pending status timeout on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // GSAP entrance animation with ScrollTrigger
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 70%',
          once: true
        }
      });

      if (headingRef.current) {
        tl.fromTo(
          headingRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
        );
      }

      const infoItems = sectionEl.querySelectorAll('[data-contact-info]');
      if (infoItems && infoItems.length > 0) {
        tl.fromTo(
          infoItems,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
          '-=0.7'
        );
      }

      const socialButtons = sectionEl.querySelectorAll('[data-social-btn]');
      if (socialButtons && socialButtons.length > 0) {
        tl.fromTo(
          socialButtons,
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'back.out(1.6)' },
          '-=0.5'
        );
      }

      const formRows = sectionEl.querySelectorAll('[data-form-row]');
      if (formRows && formRows.length > 0) {
        tl.fromTo(
          formRows,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
          '-=0.6'
        );
      }

      if (submitBtnRef.current) {
        tl.fromTo(
          submitBtnRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        );
      }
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

  // Form submit handler with EmailJS support & mailto fallback
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const isConfigured = Boolean(
      emailjsConfig?.serviceId &&
      emailjsConfig?.templateId &&
      emailjsConfig?.publicKey &&
      emailjsConfig.serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      emailjsConfig.templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      emailjsConfig.publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY' &&
      emailjsConfig.serviceId.trim() !== '' &&
      emailjsConfig.templateId.trim() !== '' &&
      emailjsConfig.publicKey.trim() !== ''
    );

    if (!isConfigured) {
      // Fallback: build mailto: link and open in new tab
      const formData = new FormData(formRef.current);
      const name = formData.get('user_name') || '';
      const email = formData.get('user_email') || '';
      const phone = formData.get('user_phone') || '';
      const subject = formData.get('subject') || 'Portfolio Inquiry';
      const message = formData.get('message') || '';

      const bodyText = `From: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`;
      const mailtoUrl = `mailto:${personalInfo?.email || 'malviyachanchal12@gmail.com'}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyText)}`;

      window.open(mailtoUrl, '_blank');
      setStatus('success');
      formRef.current.reset();

      timerRef.current = setTimeout(() => {
        setStatus('idle');
      }, 4000);
      return;
    }

    // EmailJS sending workflow
    setStatus('sending');
    try {
      const formEl = formRef.current;
      const userName = formEl.elements.user_name?.value || '';
      const userEmail = formEl.elements.user_email?.value || '';

      // Attach common template parameter aliases so user's template variables resolve
      const aliases = [
        { name: 'from_name', value: userName },
        { name: 'name', value: userName },
        { name: 'reply_to', value: userEmail },
        { name: 'email', value: userEmail }
      ];

      aliases.forEach(({ name, value }) => {
        let input = formEl.querySelector(`input[name="${name}"]`);
        if (!input) {
          input = document.createElement('input');
          input.type = 'hidden';
          input.name = name;
          formEl.appendChild(input);
        }
        input.value = value;
      });

      await emailjs.sendForm(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        formEl,
        emailjsConfig.publicKey
      );
      setStatus('success');
      formRef.current.reset();

      timerRef.current = setTimeout(() => {
        setStatus('idle');
      }, 4000);
    } catch (err) {
      console.error('EmailJS submission error:', err?.text || err?.message || err);
      setStatus('error');

      timerRef.current = setTimeout(() => {
        setStatus('idle');
      }, 4000);
    }
  };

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

  // Social icon list with SVG definitions
  const socialItems = [
    {
      id: 'instagram',
      name: 'Instagram',
      url: getSocialUrl('instagram'),
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: getSocialUrl('youtube'),
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: getSocialUrl('linkedin'),
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      id: 'github',
      name: 'GitHub',
      url: getSocialUrl('github'),
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      )
    }
  ].filter((item) => Boolean(item.url && item.url.trim() !== ''));

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#050505] text-white px-6 md:px-16 py-24 md:py-32 overflow-hidden flex items-center"
    >
      {/* Subtle Futuristic Green Horizon Glow */}
      <div
        className="absolute -bottom-48 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] lg:w-[1200px] h-[480px] pointer-events-none select-none opacity-40 blur-[110px]"
        style={{
          background:
            'radial-gradient(ellipse at bottom, rgba(120,200,40,0.18) 0%, rgba(204,255,0,0.08) 35%, transparent 70%)'
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-12 md:gap-16 lg:gap-24 items-start">
          {/* LEFT COLUMN: Headings, Direct Contact & Social Links */}
          <div className="flex flex-col">
            <h2
              ref={headingRef}
              className="text-[clamp(2.8rem,8vw,6rem)] font-black uppercase tracking-tight leading-[0.92] select-none mb-10 md:mb-16"
            >
              <span className="bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent block">
                {contactContent?.heading || 'Get in touch'}
              </span>
            </h2>

            {/* Email Contact Item */}
            <div data-contact-info className="mb-8">
              <span className="text-xs uppercase tracking-widest text-[#9CA3AF] block mb-2 font-mono">
                {contactContent?.emailLabel || 'Email:'}
              </span>
              <a
                href={`mailto:${personalInfo?.email || 'malviyachanchal12@gmail.com'}`}
                className="text-lg sm:text-xl md:text-2xl text-white font-medium tracking-wide hover:text-[#CCFF00] transition-colors duration-300 break-all"
              >
                {personalInfo?.email || 'malviyachanchal12@gmail.com'}
              </a>
            </div>

            {/* Phone Contact Item (rendered only when provided) */}
            {personalInfo?.phone && personalInfo.phone.trim() !== '' && (
              <div data-contact-info className="mb-8">
                <span className="text-xs uppercase tracking-widest text-[#9CA3AF] block mb-2 font-mono">
                  {contactContent?.phoneLabel || 'Phone:'}
                </span>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="text-lg sm:text-xl md:text-2xl text-white font-medium tracking-wide hover:text-[#CCFF00] transition-colors duration-300"
                >
                  {personalInfo.phone}
                </a>
              </div>
            )}

            {/* Social Buttons */}
            {socialItems.length > 0 && (
              <div data-contact-info className="mt-4 md:mt-8">
                <span className="text-xs uppercase tracking-widest text-[#9CA3AF] block mb-4 font-mono">
                  {contactContent?.followLabel || 'Follow us'}
                </span>
                <div className="flex flex-wrap items-center gap-3.5">
                  {socialItems.map((social) => (
                    <a
                      key={social.id}
                      data-social-btn
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white hover:text-[#CCFF00] hover:border-[#CCFF00]/50 hover:shadow-[0_0_20px_rgba(204,255,0,0.22)] hover:scale-105 transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: The Editorial Contact Form */}
          <div className="w-full">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
              noValidate={false}
            >
              {/* Row 1: Name + Email */}
              <div data-form-row className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="user_name"
                    className="block text-xs uppercase tracking-wider text-[#9CA3AF] mb-2 font-medium"
                  >
                    Your Name <span className="text-[#CCFF00]">*</span>
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full bg-[#111111] text-white text-sm sm:text-base px-4 py-3.5 rounded-[10px] border border-white/10 placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-[#CCFF00]/40 transition-all duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="user_email"
                    className="block text-xs uppercase tracking-wider text-[#9CA3AF] mb-2 font-medium"
                  >
                    Email address <span className="text-[#CCFF00]">*</span>
                  </label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    required
                    placeholder="Your email address"
                    className="w-full bg-[#111111] text-white text-sm sm:text-base px-4 py-3.5 rounded-[10px] border border-white/10 placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-[#CCFF00]/40 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Row 2: Phone + Subject */}
              <div data-form-row className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="user_phone"
                    className="block text-xs uppercase tracking-wider text-[#9CA3AF] mb-2 font-medium"
                  >
                    Phone
                  </label>
                  <input
                    id="user_phone"
                    name="user_phone"
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full bg-[#111111] text-white text-sm sm:text-base px-4 py-3.5 rounded-[10px] border border-white/10 placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-[#CCFF00]/40 transition-all duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs uppercase tracking-wider text-[#9CA3AF] mb-2 font-medium"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Subject"
                    className="w-full bg-[#111111] text-white text-sm sm:text-base px-4 py-3.5 rounded-[10px] border border-white/10 placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-[#CCFF00]/40 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Row 3: Full Width Message */}
              <div data-form-row>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-wider text-[#9CA3AF] mb-2 font-medium"
                >
                  Message <span className="text-[#CCFF00]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Write something...."
                  className="w-full bg-[#111111] text-white text-sm sm:text-base px-4 py-3.5 rounded-[10px] border border-white/10 placeholder:text-zinc-600 focus:outline-none focus:border-white/25 focus:ring-1 focus:ring-[#CCFF00]/40 transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit Button & Status Alerts */}
              <div data-form-row className="pt-2">
                <button
                  ref={submitBtnRef}
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-white text-black font-semibold text-sm uppercase tracking-wider py-4 rounded-[9px] hover:bg-neutral-200 transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-[#CCFF00]/50"
                >
                  {status === 'sending' ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-black"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>

                {/* Subtle Status Feedback Alert */}
                {status === 'success' && (
                  <p
                    role="status"
                    className="text-sm font-medium text-[#CCFF00] mt-3.5 text-center sm:text-left transition-opacity duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 text-[#CCFF00]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Message sent successfully!</span>
                  </p>
                )}

                {status === 'error' && (
                  <p
                    role="status"
                    className="text-sm font-medium text-rose-400 mt-3.5 text-center sm:text-left transition-opacity duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>Failed to send message. Please try again or reach out directly via email.</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
