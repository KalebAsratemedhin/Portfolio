'use client';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineBriefcase } from 'react-icons/hi';
import SectionHeading from './SectionHeading';
import { getExperiences } from '../lib/experiences';
import type { DescriptionPoint, Experience as Item } from '../types/experience';

const ease = [0.16, 1, 0.3, 1] as const;
const items = getExperiences();

const month = (d: string) => new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const range = (i: Item) => `${month(i.from)} to ${i.to ? month(i.to) : 'now'}`;

function Points({ points }: { points: DescriptionPoint[] }) {
  return (
    <div className="mt-4 space-y-2 text-[15px] font-light leading-relaxed text-textSecondary">
      {points.map((p, i) =>
        typeof p === 'string' ? (
          <p key={i}>{p}</p>
        ) : (
          <div key={i}>
            <p>{p.text}</p>
            {p.children && (
              <ul className="mt-2 space-y-1">
                {p.children.map((c) => (
                  <li key={c} className="flex gap-3 text-textTertiary">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-textTertiary" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      )}
    </div>
  );
}

/**
 * One stop on the timeline. Work sits left of the spine and education right (on md+);
 * the year fills the empty side. On mobile everything stacks to the right of a left spine.
 */
function Entry({ item, showYear }: { item: Item; showYear: boolean }) {
  const reduce = useReducedMotion();
  const work = item.type === 'work';
  const Icon = work ? HiOutlineBriefcase : HiOutlineAcademicCap;
  const place = [item.company_name, item.city || item.country].filter(Boolean).join(', ');
  const from = work ? -24 : 24;

  const card = (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 0.9, ease }}
      className={work ? 'md:text-right' : ''}
    >
      <p className={`flex items-center gap-2 text-xs text-textTertiary ${work ? 'md:flex-row-reverse' : ''}`}>
        <Icon size={14} className="text-accent" aria-hidden />
        <span>{work ? 'Work' : 'Education'}</span>
        <span aria-hidden>·</span>
        <span className="tabular-nums">{range(item)}</span>
      </p>
      <h3 className="mt-3 text-xl font-light tracking-tight md:text-2xl">{item.title}</h3>
      <p className="mt-1 text-sm text-textTertiary">{place}</p>
      <div className={work ? 'md:ml-auto md:max-w-md' : 'md:max-w-md'}>
        <Points points={item.description} />
      </div>
    </motion.div>
  );

  const year = (
    <motion.span
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      transition={{ duration: 1, ease, delay: 0.15 }}
      className={`hidden select-none text-6xl font-extralight tabular-nums tracking-tight md:block ${
        work ? '' : 'text-right'
      }`}
      style={{ color: 'color-mix(in srgb, var(--text-primary) 18%, transparent)' }}
      aria-hidden
    >
      {new Date(item.from).getFullYear()}
    </motion.span>
  );

  return (
    <li className="group relative grid grid-cols-[2.5rem_1fr] md:grid-cols-[1fr_5rem_1fr]">
      {/* dot on the spine; lights up when reached */}
      <div className="col-start-1 row-start-1 flex justify-center pt-1.5 md:col-start-2">
        <span className="relative z-10 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-accent bg-bgPrimary ring-[6px] ring-bgPrimary">
          <motion.span
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -40% 0px' }}
            transition={{ duration: 0.6, ease }}
            className="block h-full w-full rounded-full bg-accent"
          />
        </span>
      </div>

      <div className={`col-start-2 row-start-1 pb-16 group-last:pb-0 md:pb-20 ${work ? 'md:col-start-1' : 'md:col-start-3'}`}>{card}</div>
      <div className={`row-start-1 hidden md:block ${work ? 'md:col-start-3' : 'md:col-start-1'}`}>{showYear && year}</div>
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="scroll-mt-20 py-28 md:py-36">
      <div id="education" className="container-page max-w-5xl scroll-mt-20">
        <SectionHeading title="Where I've been" count={items.length} />

        <div className="mb-10 hidden grid-cols-[1fr_5rem_1fr] text-sm text-textTertiary md:grid">
          <span className="text-right">Work</span>
          <span />
          <span>Education</span>
        </div>

        <div className="relative">
          {/* spine: a faint track with an accent fill that follows the scroll */}
          <div className="absolute bottom-24 left-[1.25rem] top-2 w-px -translate-x-1/2 bg-border md:left-1/2" aria-hidden>
            <motion.div
              style={reduce ? undefined : { scaleY: fill }}
              className="h-full w-full origin-top bg-accent"
            />
          </div>

          <ol ref={ref} className="relative">
            {items.map((item, i) => (
              <Entry
                key={`${item.type}-${item.id}`}
                item={item}
                showYear={i === 0 || new Date(items[i - 1].from).getFullYear() !== new Date(item.from).getFullYear()}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
