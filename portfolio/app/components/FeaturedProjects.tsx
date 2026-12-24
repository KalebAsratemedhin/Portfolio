'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FaGithub, FaPlay } from 'react-icons/fa';
import { HiArrowNarrowRight } from 'react-icons/hi';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { getProjects } from '../lib/projects';
import type { Project } from '../types/project';

const projects = getProjects();

/** Placeholder repo links (bare https://github.com) are hidden. */
function hasRealRepo(url: string) {
  try {
    return new URL(url).pathname.replace(/\/$/, '').length > 0;
  } catch {
    return false;
  }
}

/** Browser window that tilts upright and settles as it scrolls into view. */
function BrowserFrame({ project, priority }: { project: Project; priority: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'center 55%'] });
  const rotateX = useTransform(enter, [0, 1], [22, 0]);
  const scale = useTransform(enter, [0, 1], [0.86, 1]);
  const opacity = useTransform(enter, [0, 0.4], [0.3, 1]);

  const host = project.demo_link ? new URL(project.demo_link).host : `${project.title.toLowerCase()}.app`;

  const screen = project.demo_image_url ? (
    <Image
        src={project.demo_image_url}
        alt={`${project.title} home page`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
  ) : (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-2"
      style={{
        background:
          'radial-gradient(90% 90% at 30% 20%, color-mix(in srgb, var(--accent) 40%, var(--bg-secondary)), var(--bg-secondary) 70%)',
      }}
    >
      <span className="text-4xl font-extralight tracking-tight md:text-5xl">{project.title}</span>
      <span className="eyebrow">Demo coming soon</span>
    </div>
  );

  const frame = (
    <div className="overflow-hidden rounded-xl border bg-surface shadow-[0_50px_90px_-45px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-3 border-b px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex-1 truncate rounded-md bg-bgPrimary px-3 py-1 text-center text-[11px] text-textTertiary">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-bgSecondary">{screen}</div>
    </div>
  );

  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={reduce ? undefined : { rotateX, scale, opacity, transformOrigin: '50% 100%' }}>
        {project.demo_link ? (
          <a href={project.demo_link} target="_blank" rel="noopener noreferrer" className="group block" aria-label={`Open ${project.title}`}>
            {frame}
          </a>
        ) : (
          frame
        )}
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="border-y bg-bgSecondary scroll-mt-20 py-28 md:py-36">
      <div className="container-page">
        <SectionHeading title="Selected work" count={projects.length} />

        <div className="space-y-28 md:space-y-40">
          {projects.map((p, i) => {
            return (
              <article key={p.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-7">
                  <BrowserFrame project={p} priority={i === 0} />
                </div>
                <Reveal delay={100} className="lg:col-span-5">
<p className="text-sm tabular-nums text-textTertiary">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-2 text-3xl font-light tracking-tight md:text-4xl">{p.title}</h3>
                  <p className="mt-5 font-light leading-relaxed text-textSecondary">{p.description}</p>
                  <p className="mt-6 text-sm leading-relaxed text-textTertiary">
                    <span className="sr-only">Built with: </span>
                    {p.tags.join(' / ')}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
                    {p.demo_link && (
                      <a href={p.demo_link} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-textPrimary">
                        <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 group-hover:after:origin-left group-hover:after:scale-x-100">
                          Visit live site
                        </span>
                        <HiArrowNarrowRight className="text-accent transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    )}
                    {p.video_link && (
                      <a href={p.video_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-textSecondary transition-colors hover:text-accent">
                        <FaPlay className="text-xs" /> Watch demo
                      </a>
                    )}
                    {hasRealRepo(p.github_link) && (
                      <a href={p.github_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-textSecondary transition-colors hover:text-accent">
                        <FaGithub /> Source
                      </a>
                    )}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
