import { RESIDENCE } from '@/content/data';
import { Heading } from '@/components/ui/Heading';
import { LoopVideo } from '@/components/ui/LoopVideo';
import { Reveal } from '@/components/ui/Reveal';

/** One finished home, room by room: a walkthrough clip beside the client's own photos. */
export function Residence() {
  return (
    <section className="u-shell pb-14 md:pb-28" aria-labelledby="residence-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Heading id="residence-title" eyebrow="Inside a finished home" lines={['One residence,', '*all in marble.*']} />
        <Reveal x={26} delay={120} className="max-w-md text-[var(--color-ink-2)]">
          <p>A private Dubai apartment in white, grey-veined marble: waterfall island, cooking niche, fluted vanities and a curved bath wall.</p>
        </Reveal>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4">
        <Reveal as="li" className="row-span-2">
          <div className="relative h-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-card)]">
            <LoopVideo src="/video/master-bath.mp4" poster="/video/master-bath.webp" label="Walkthrough of the main bathroom: long marble vanity, marble floor and walls" />
            <span className="u-pill u-glass pointer-events-none absolute left-3 top-3 !text-[0.68rem]">Walkthrough</span>
          </div>
        </Reveal>
        {RESIDENCE.map((r, i) => (
          <Reveal as="li" key={r.image} delay={((i + 1) % 4) * 70}>
            <figure className="group">
              <div className="sheen relative aspect-[3/4] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-card)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.image} alt={r.alt} className="zoom-img absolute inset-0 h-full w-full object-cover" loading="lazy" />
              </div>
              <figcaption className="mt-2.5 text-[0.95rem] leading-tight md:text-[1.1rem]">{r.title}</figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
