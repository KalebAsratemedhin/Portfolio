import Reveal from './Reveal';

/** Left-aligned heading whose words slide up into place; optional item count in superscript. */
export default function SectionHeading({ title, count, note }: { title: string; count?: number; note?: string }) {
  const words = title.split(' ');
  return (
    <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-20">
      <h2 className="text-4xl font-light tracking-tight md:text-[3.25rem] md:leading-[1.05]" aria-label={title}>
        {words.map((w, i) => (
          <span key={i} className="mask" aria-hidden>
            <span style={{ '--i': i } as React.CSSProperties}>
              {w}
              {i < words.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        ))}
        {count !== undefined && (
          <sup className="ml-2 align-super text-sm font-normal tabular-nums text-textTertiary md:text-base">
            ({String(count).padStart(2, '0')})
          </sup>
        )}
      </h2>
      {note && <p className="max-w-xs text-sm font-light leading-relaxed text-textTertiary">{note}</p>}
    </Reveal>
  );
}
