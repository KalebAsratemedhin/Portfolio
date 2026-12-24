'use client';
import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiArrowNarrowRight, HiDownload } from 'react-icons/hi';
import Magnetic from './Magnetic';
import { profile, socialLinks } from '../data/portfolio';

const ease = [0.16, 1, 0.3, 1] as const;
const github = socialLinks.find((s) => s.id === 'github');
const linkedin = socialLinks.find((s) => s.id === 'linkedin');

function Letters({ text, delay, className = '' }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.12em] ${className}`} aria-hidden>
      {Array.from(text).map((c, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: '115%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.1, ease, delay: delay + i * 0.04 }}
        >
          {c}
        </motion.span>
      ))}
    </span>
  );
}

function Fade({ children, delay, className = '' }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function HeroSection() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const x = useTransform(sx, [-0.5, 0.5], [-18, 18]);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24"
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
      }}
      onMouseLeave={() => {
        mx.set(0);
      }}
    >
      <div className="container-page relative grid min-h-[calc(100svh-6rem)] items-center gap-6 md:grid-cols-12 md:gap-8">
        <div className="relative z-10 pt-6 md:col-span-7 md:pb-16 md:pt-0">
          <Fade delay={0.1}>
            <p className="text-sm text-textTertiary">
              Full-stack developer<span className="hidden sm:inline">, based in {profile.location.split(',')[0]}</span>
            </p>
          </Fade>
          <h1 className="mt-5 text-[3.25rem] font-extralight leading-[0.98] tracking-tight sm:text-6xl lg:text-[5.25rem]">
            <span className="sr-only">{profile.name}</span>
            <Letters text="Kaleb" delay={0.25} />
            <Letters text="Asratemedhin" delay={0.4} className="text-textSecondary" />
          </h1>
          <Fade delay={1.05}>
            <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-textSecondary">
              I build web products, backends and AI tools, with clean code and thoughtful design.
            </p>
          </Fade>

          <Fade delay={1.2} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#projects" className="btn-solid group">
                View work
                <HiArrowNarrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <a href={profile.resume} download="Kaleb_Asratemedhin_Resume.pdf" className="btn-outline">
              <HiDownload /> Résumé
            </a>
            <span className="flex gap-3">
              {github && (
                <a href={github.href} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-square">
                  <FaGithub size={17} />
                </a>
              )}
              {linkedin && (
                <a href={linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-square">
                  <FaLinkedinIn size={16} />
                </a>
              )}
            </span>
          </Fade>
        </div>

        {/* cut-out portrait, no frame, standing on the hero's bottom edge */}
        <div className="relative self-end md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease, delay: 0.3 }}
            className="mx-auto w-full max-w-[24rem] md:max-w-[30rem]"
          >
            <motion.div style={reduce ? undefined : { x }}>
              <div className="relative aspect-[1100/2263] max-h-[82svh] w-full">
                <Image
                  src="/profile-portrait.webp"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 768px) 480px, 90vw"
                  className="object-contain object-bottom"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
