'use client';
import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Image from 'next/image';
import { HiMenuAlt4, HiMoon, HiSun, HiX } from 'react-icons/hi';
import { useTheme } from '../contexts/ThemeContext';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['home', ...links.map((l) => l.id), 'education', 'services'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const current = active === 'education' ? 'experience' : active === 'services' ? 'skills' : active;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-border bg-[color-mix(in_srgb,var(--bg-primary)_88%,transparent)] backdrop-blur-md'
          : 'border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-20" aria-label="Main">
        <a href="#home" className="relative block h-7 w-44 md:h-8 md:w-52" onClick={() => setOpen(false)}>
          <Image
            src="/logo-signature.png"
            alt="Kaleb Asratemedhin"
            fill
            priority
            sizes="208px"
            className="logo-ink object-contain object-left"
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex gap-7">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative text-sm transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-accent after:transition-all after:duration-300 ${
                    current === id
                      ? 'text-textPrimary after:w-full'
                      : 'text-textTertiary after:w-0 hover:text-textPrimary hover:after:w-full'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleTheme}
            className="icon-square h-9 w-9"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <HiSun size={16} /> : <HiMoon size={16} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleTheme} className="icon-square h-9 w-9" aria-label="Toggle theme">
            {theme === 'dark' ? <HiSun size={16} /> : <HiMoon size={16} />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center text-textPrimary"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <HiX size={22} /> : <HiMenuAlt4 size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-page pb-6 md:hidden">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block border-b py-4 text-base ${
                  current === id ? 'text-accent' : 'text-textSecondary'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <motion.span aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent" />
    </header>
  );
}
