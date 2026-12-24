import { HiArrowNarrowRight } from 'react-icons/hi';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { servicesData } from '../data/portfolio';

export default function Services() {
  return (
    <section id="services" className="border-y bg-bgSecondary scroll-mt-20 py-28 md:py-36">
      <div className="container-page max-w-5xl">
        <SectionHeading title="What I can do for you" />
        <ul className="border-t">
          {servicesData.map((s, i) => (
            <Reveal key={s.id} delay={i * 90}>
              <li className="group relative overflow-hidden border-b">
                {/* accent fill that rises on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <a
                  href="#contact"
                  className="relative flex flex-col gap-4 px-2 py-9 transition-colors duration-500 group-hover:text-bgPrimary md:flex-row md:items-center md:justify-between md:gap-10 md:px-6"
                >
                  <span className="flex items-baseline gap-6">
                    <span className="w-6 text-sm font-light tabular-nums opacity-60">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-2xl font-light tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                      {s.title}
                    </span>
                  </span>
                  <span className="flex items-center gap-8 md:max-w-md">
                    <span className="font-light leading-relaxed opacity-75">{s.description}</span>
                    <HiArrowNarrowRight
                      className="hidden shrink-0 -rotate-45 transition-transform duration-500 group-hover:rotate-0 md:block"
                      size={22}
                    />
                  </span>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
