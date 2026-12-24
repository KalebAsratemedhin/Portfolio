import type { ComponentType } from 'react';
import {
  SiAngular,
  SiCsharp,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGo,
  SiJavascript,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';
import { skillsData } from '../data/portfolio';
import SectionHeading from './SectionHeading';

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

type SkillVisual = {
  name: string;
  Icon?: IconComponent;
  /** Local public asset path when react-icons is unavailable */
  src?: string;
};

const skillVisuals: Record<string, SkillVisual> = {
  TypeScript: { name: 'TypeScript', Icon: SiTypescript },
  Python: { name: 'Python', Icon: SiPython },
  'C#': { name: 'C#', Icon: SiCsharp },
  Java: { name: 'Java', Icon: SiOpenjdk },
  Golang: { name: 'Golang', Icon: SiGo },
  JavaScript: { name: 'JavaScript', Icon: SiJavascript },
  FastAPI: { name: 'FastAPI', Icon: SiFastapi },
  Django: { name: 'Django', Icon: SiDjango },
  'Nest.js': { name: 'Nest.js', Icon: SiNestjs },
  'React.js': { name: 'React.js', Icon: SiReact },
  'Next.js': { name: 'Next.js', Icon: SiNextdotjs },
  Vue: { name: 'Vue', Icon: SiVuedotjs },
  'Angular.js': { name: 'Angular.js', Icon: SiAngular },
  'Express.js': { name: 'Express.js', Icon: SiExpress },
  MERN: { name: 'MERN', Icon: SiNodedotjs },
  'Vector DBs (Weaviate)': { name: 'Weaviate', src: '/skills/weaviate-icon.png' },
  MongoDB: { name: 'MongoDB', Icon: SiMongodb },
  MySQL: { name: 'MySQL', Icon: SiMysql },
  PostgreSQL: { name: 'PostgreSQL', Icon: SiPostgresql },
  Git: { name: 'Git', Icon: SiGit },
  Docker: { name: 'Docker', Icon: SiDocker },
  Linux: { name: 'Linux', Icon: SiLinux },
  gRPC: { name: 'gRPC', src: '/skills/grpc.svg' },
  Microservices: { name: 'Microservices', Icon: SiKubernetes },
  Langgraph: { name: 'LangGraph', Icon: SiLangchain },
  Langchain: { name: 'Langchain', Icon: SiLangchain },
  n8n: { name: 'n8n', Icon: SiN8N },
};

const groups = [
  { label: 'Languages', skills: skillsData.programmingLanguages },
  { label: 'Frameworks', skills: skillsData.librariesAndFrameworks },
  { label: 'Databases', skills: skillsData.databases },
  { label: 'Tools', skills: skillsData.technologiesAndTools },
];

function SkillIcon({ skill, size = 'h-3.5 w-3.5' }: { skill: SkillVisual; size?: string }) {
  if (skill.Icon) {
    const Icon = skill.Icon;
    return <Icon className={`${size} text-textSecondary`} aria-hidden />;
  }
  if (skill.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={skill.src} alt="" width={20} height={20} className={`${size} object-contain`} loading="lazy" />;
  }
  return <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />;
}

const all = groups.flatMap((g) => g.skills);

/** Repeat a short list so its strip is always wider than the screen, then double it for a seamless loop. */
function track(skills: string[]) {
  const base: string[] = [];
  while (base.length < 12) base.push(...skills);
  return [...base, ...base];
}

function Tile({ name }: { name: string }) {
  const skill = skillVisuals[name] ?? { name };
  return (
    <span className="mx-2.5 inline-flex items-center gap-3 whitespace-nowrap rounded-full border px-5 py-2.5 text-base font-light text-textSecondary transition-colors duration-300 hover:border-textPrimary hover:text-textPrimary md:text-lg">
      <SkillIcon skill={skill} size="h-5 w-5" />
      {name}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 overflow-hidden py-28 md:py-36">
      <div className="container-page">
        <SectionHeading title="Tools I work with" count={all.length} />
      </div>

      <div className="container-page space-y-8 md:space-y-5">
        {groups.map((g, r) => (
          <div key={g.label} className="md:grid md:grid-cols-[11rem_minmax(0,1fr)] md:items-center md:gap-6">
            <h3 className="mb-3 text-sm text-textTertiary md:mb-0">
              {g.label} <span className="tabular-nums">({g.skills.length})</span>
            </h3>
            <ul className="sr-only">
              {g.skills.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <div aria-hidden className="marquee-wrap fade-edges overflow-hidden py-1">
              <div
                className={`marquee ${r % 2 === 1 ? 'marquee-reverse' : ''}`}
                style={{ '--speed': `${48 + r * 9}s` } as React.CSSProperties}
              >
                {track(g.skills).map((name, i) => (
                  <Tile key={`${name}-${i}`} name={name} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
