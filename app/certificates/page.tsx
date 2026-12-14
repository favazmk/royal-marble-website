import type { Metadata } from 'next';
import Link from 'next/link';

import { CERTIFICATE_HOLDER, CERTIFICATES, CERTIFICATIONS } from '@/content/data';
import { SITE } from '@/lib/site';
import { Breadcrumbs } from '@/components/sections/PageHero';
import { CertificateGallery } from '@/components/sections/CertificateGallery';
import { Cta } from '@/components/sections/Cta';
import { JsonLd } from '@/components/layout/JsonLd';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowIcon } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: 'Certificates — ISO & Facade System Certifications',
  description:
    'ISO 9001, 14001 and 45001 certified marble factory, with facade-system certificates from Cosentino (Dekton), Rockany and Al Jedar Steel. View and download every certificate.',
  alternates: { canonical: '/certificates/' },
};

/** Three scans fanned out on the hero panel; the first is the landscape Dekton certificate. */
const FAN = [
  { slug: 'rockany-t-l-profiles', style: 'left-[2%] top-[14%] w-[44%] -rotate-[9deg]' },
  { slug: 'al-jedar-rockany-universal', style: 'right-[2%] top-[8%] w-[44%] rotate-[7deg]' },
  { slug: 'cosentino-dekton-facades', style: 'left-1/2 bottom-[4%] w-[78%] -translate-x-1/2 -rotate-[1.5deg]' },
];

export default function CertificatesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: 'Certificates', href: '/certificates/' }]} />

      <section className="u-shell pt-[5.6rem] md:pt-28">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-espresso)] text-[var(--color-paper)] grain">
          <div className="grid gap-10 p-6 md:p-10 lg:min-h-[min(80svh,46rem)] lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div className="flex h-full flex-col">
              <Reveal className="max-w-[34rem]">
                <p className="u-label text-[var(--color-gold-2)]">Quality you can verify</p>
                <h1 className="mt-4 text-[clamp(2.1rem,4.4vw,3.8rem)]">Certified by the people who make the systems.</h1>
                <p className="mt-4 max-w-md text-white/75">
                  ISO-certified management systems at the factory, and installers examined and certified by the facade-system
                  manufacturers themselves. Every certificate is here to view and download.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  <a href="#facade-certificates" className="btn btn-light">
                    View certificates <span className="btn-dot" aria-hidden="true"><ArrowIcon /></span>
                  </a>
                  <Link href="/contact" className="btn btn-ghost-light">Request documents</Link>
                </div>
              </Reveal>
              <p
                aria-hidden="true"
                className="mt-auto hidden select-none pt-16 leading-[0.78] tracking-[-0.05em] lg:block"
                style={{ fontFamily: 'var(--font-outfit)', fontWeight: 200, fontSize: 'clamp(4rem, 9vw, 9rem)' }}
              >
                certified
              </p>
            </div>

            <Reveal delay={150} className="relative mx-auto aspect-[1/1] w-full max-w-[34rem]">
              {FAN.map((f) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={f.slug}
                  src={`/certificates/${f.slug}-sm.webp`}
                  alt=""
                  className={`absolute rounded-[6px] shadow-[0_40px_70px_-30px_rgb(0_0_0/0.75)] ${f.style}`}
                  fetchPriority="high"
                />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section id="facade-certificates" className="u-shell scroll-mt-28 py-16 md:py-28" aria-labelledby="facade-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <Heading id="facade-title" eyebrow="Facade systems" lines={['Trained on site.', '*Certified by the maker.*']} />
          <Reveal x={26} delay={120} className="space-y-4 text-[var(--color-ink-2)] lg:max-w-lg lg:justify-self-end">
            <p>
              A ventilated facade is only as good as its fixings. Our group&rsquo;s installers have been examined by Rockany,
              Al Jedar Steel and Cosentino on the anchoring and sub-frame systems we install: Z-brackets, T and L profiles, the
              Rockany Universal system and Dekton facades.
            </p>
            <p className="text-sm text-[var(--color-ink-3)]">
              Issued to our sister company, {CERTIFICATE_HOLDER}. Select a certificate to view it full size.
            </p>
          </Reveal>
        </div>
        <div className="mt-12">
          <CertificateGallery />
        </div>
      </section>

      <section className="u-shell pb-16 md:pb-28" aria-labelledby="iso-title">
        <Reveal className="rounded-[var(--radius-xl)] bg-[var(--color-night)] p-6 text-[var(--color-paper)] md:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="u-label text-[var(--color-gold-2)]">Management systems</p>
              <h2 id="iso-title" className="mt-4 text-[length:var(--text-headline)]">
                The factory, <span className="u-gold-text">audited.</span>
              </h2>
              <p className="mt-5 max-w-sm text-white/65">
                {SITE.legalName} is certified for quality, environmental and occupational health and safety management.
                Copies are available on request with your tender documents.
              </p>
            </div>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {CERTIFICATIONS.map((c) => (
                <li key={c.code} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-6">
                  <span className="text-[1.35rem] font-light [font-family:var(--font-outfit)]">{c.code}</span>
                  <span>
                    <span className="block font-medium">{c.title}</span>
                    <span className="mt-1 block text-xs tabular-nums text-white/50">{c.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <Cta />

      <JsonLd
        data={{
          '@type': 'ItemList',
          name: 'Royal Marble certificates',
          itemListElement: CERTIFICATES.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'EducationalOccupationalCredential',
              name: c.title,
              credentialCategory: 'certificate',
              dateCreated: c.iso,
              recognizedBy: { '@type': 'Organization', name: c.issuer.split(' · ')[0] },
              url: `${SITE.url}/certificates/${c.slug}.pdf`,
              image: `${SITE.url}/certificates/${c.slug}.webp`,
            },
          })),
        }}
      />
    </>
  );
}
