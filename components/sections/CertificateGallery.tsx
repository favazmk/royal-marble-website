'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { CERTIFICATE_HOLDER, CERTIFICATES } from '@/content/data';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowIcon } from '@/components/ui/icons';

const pdf = (slug: string) => `/certificates/${slug}.pdf`;

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'} />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 2v8M4.5 6.8 8 10.3l3.5-3.5M2.5 13.5h11" />
    </svg>
  );
}

/**
 * Certificate cards that open the full scan in a modal viewer. A native
 * <dialog> gives Esc, focus trapping and inert background for free; arrow keys
 * step between certificates.
 */
export function CertificateGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = CERTIFICATES.length;

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)), [count]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => setIndex(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    el.addEventListener('close', onClose);
    el.addEventListener('keydown', onKey);
    return () => {
      el.removeEventListener('close', onClose);
      el.removeEventListener('keydown', onKey);
    };
  }, [step]);

  // Lock the page behind the viewer while it is open (same approach as the header menu).
  const isOpen = index !== null;
  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? 'hidden' : '';
  }, [isOpen]);

  const c = index === null ? null : CERTIFICATES[index];

  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {CERTIFICATES.map((cert, i) => (
          <Reveal as="li" key={cert.slug} delay={(i % 4) * 70} className="lift u-card group flex flex-col overflow-hidden">
            <button
              type="button"
              onClick={() => open(i)}
              className="relative grid aspect-[4/5] place-items-center overflow-hidden bg-[var(--color-ground)] p-6 text-left"
              aria-label={`View certificate: ${cert.title}, ${cert.issuer}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/certificates/${cert.slug}-sm.webp`}
                alt=""
                loading="lazy"
                className={`zoom-img max-h-full w-auto rounded-[6px] shadow-[0_22px_40px_-24px_rgb(38_27_22/0.65)] ${cert.orientation === 'landscape' ? 'max-w-full' : 'max-w-[82%]'}`}
              />
              <span className="icon-btn absolute right-4 top-4 !bg-[var(--color-ink)] !text-white" aria-hidden="true"><ArrowIcon /></span>
            </button>
            <div className="flex flex-1 flex-col p-6">
              <p className="u-label text-[var(--color-ink-3)]">{cert.issuer}</p>
              <h3 className="mt-3 text-[1.2rem] leading-snug">{cert.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-ink-2)]">{cert.body}</p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
                <span className="tabular-nums text-[var(--color-ink-3)]">{cert.date}</span>
                <a href={pdf(cert.slug)} download className="link-draw inline-flex items-center gap-1.5 font-medium">
                  <DownloadIcon /> PDF
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={c ? `${c.title} — ${c.issuer}` : 'Certificate'}
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-[var(--color-paper)] backdrop:bg-[rgb(20_14_11/0.9)] backdrop:backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {c ? (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="u-shell flex items-start justify-between gap-4 pt-5">
              <div className="min-w-0">
                <p className="u-label text-[var(--color-gold-2)]">{c.issuer} · {c.date}</p>
                <p className="mt-2 truncate text-[1.05rem] font-medium md:text-[1.25rem]">{c.title}</p>
                <p className="mt-1 text-xs text-white/55">Issued to {CERTIFICATE_HOLDER}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a href={pdf(c.slug)} download className="btn btn-light !py-2.5 text-sm">
                  <DownloadIcon /> <span className="hidden sm:inline">Download</span> PDF
                </a>
                <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-xl hover:bg-white/20" aria-label="Close" autoFocus>
                  ×
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-5 md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={c.slug}
                src={`/certificates/${c.slug}.webp`}
                alt={`${c.title} certificate from ${c.issuer}, issued to ${CERTIFICATE_HOLDER}, dated ${c.date}`}
                className="max-h-full max-w-full rounded-[6px] object-contain shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
              />
              <button type="button" onClick={() => step(-1)} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:left-8" aria-label="Previous certificate">
                <Chevron dir="left" />
              </button>
              <button type="button" onClick={() => step(1)} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:right-8" aria-label="Next certificate">
                <Chevron dir="right" />
              </button>
            </div>
            <p className="pb-5 text-center text-xs tabular-nums text-white/50" aria-live="polite">
              {(index ?? 0) + 1} / {count}
            </p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
