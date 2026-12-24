'use client';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { HiDownload } from 'react-icons/hi';
import Reveal from './Reveal';
import { profile } from '../data/portfolio';

const lead = `Hi, I'm Kaleb Asratemedhin, a full-stack developer who cares about building software that genuinely makes people's work easier.`;
const highlight = new Set(['Kaleb', 'Asratemedhin,']);

function Word({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={`inline-block ${accent ? 'text-accent' : ''}`}>
      {children}&nbsp;
    </motion.span>
  );
}

const facts = [
  { k: 'Based in', v: profile.location },
  { k: 'Focus', v: 'Web apps, APIs & AI tools' },
  { k: 'Education', v: 'BSc Software Engineering, AAU' },
];

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] });
  const words = lead.split(' ');

  return (
    <section id="about" className="relative border-y bg-bgSecondary scroll-mt-20 py-28 md:py-40">
      <div className="container-page max-w-5xl">
        <Reveal>
          <h2 className="text-sm text-textTertiary">About</h2>
        </Reveal>

        <p ref={ref} className="mt-8 text-[1.9rem] font-light leading-[1.25] tracking-tight md:text-[2.75rem]" aria-label={lead}>
          {words.map((w, i) =>
            reduce ? (
              <span key={i} className={highlight.has(w) ? 'text-accent' : ''}>
                {w}{' '}
              </span>
            ) : (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={highlight.has(w)}>
                {w}
              </Word>
            )
          )}
        </p>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-12">
          <Reveal className="space-y-5 font-light leading-relaxed text-textSecondary md:col-span-7">
            <p>
              I build for clients ranging from individuals and small businesses to large enterprises:
              web apps, APIs and AI-assisted tools, from first sketch to production.
            </p>
            <p>
              My work has spanned banking, healthcare, SaaS and AI startups. I trained with A2SV and
              10 Academy, and graduated in Software Engineering from Addis Ababa University in July 2026.
            </p>
            <a href={profile.resume} download="Kaleb_Asratemedhin_Resume.pdf" className="btn-outline !mt-8">
              <HiDownload /> Download résumé
            </a>
          </Reveal>

          <Reveal delay={150} className="md:col-span-4 md:col-start-9">
            <dl className="divide-y border-y">
              {facts.map((f) => (
                <div key={f.k} className="flex flex-col gap-1 py-4">
                  <dt className="eyebrow">{f.k}</dt>
                  <dd className="text-sm">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
