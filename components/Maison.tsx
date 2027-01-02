'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { maison } from '@/content/site';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Visite d'une maison au défilement, à partir de 4 images fixes : la caméra « avance » vers la porte
// (zoom sur l'image), puis un éclat de lumière dorée fait passer à la pièce suivante.
// Sans JavaScript ou avec moins de mouvement demandé : les 4 pièces s'affichent l'une sous l'autre.
// Pas d'épinglage GSAP : la scène reste collée en haut grâce à position: sticky (CSS).
export function Maison() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const section = root.current!;
        section.classList.add('is-anim');
        const zoom = window.matchMedia('(max-width: 700px)').matches ? 1.22 : 1.4;
        const pieces = gsap.utils.toArray<HTMLElement>('.maison-piece', section);
        const eclat = section.querySelector('.maison-eclat');

        gsap.set(pieces, { autoAlpha: 0 });
        gsap.set(pieces[0], { autoAlpha: 1 });
        gsap.set('.maison-legende', { autoAlpha: 0, y: 20 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        });

        pieces.forEach((piece, i) => {
          const img = piece.querySelector('img');
          const legende = piece.querySelector('.maison-legende');
          const derniere = i === pieces.length - 1;
          const debut = i * 1;
          tl.fromTo(img, { scale: 1 }, { scale: derniere ? 1.1 : zoom, duration: 1 }, debut);
          tl.to(legende, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.out' }, debut + 0.1);
          if (derniere) return;
          tl.to(legende, { autoAlpha: 0, y: -20, duration: 0.15 }, debut + 0.7);
          tl.to(eclat, { opacity: 1, duration: 0.15, ease: 'power2.in' }, debut + 0.85);
          tl.set(piece, { autoAlpha: 0 }, debut + 1);
          tl.set(pieces[i + 1], { autoAlpha: 1 }, debut + 1);
          tl.to(eclat, { opacity: 0, duration: 0.15, ease: 'power2.out' }, debut + 1);
        });

        return () => section.classList.remove('is-anim');
      });
    },
    { scope: root },
  );

  return (
    <section className="maison" id="maison" ref={root} aria-label={maison.label}>
      <div className="maison-scene">
        {maison.pieces.map((piece) => (
          <figure className="maison-piece" key={piece.image}>
            <picture>
              <source media="(max-width: 700px)" srcSet={`${piece.image}-m.webp`} />
              <img src={`${piece.image}.webp`} alt={piece.alt} loading="lazy" decoding="async" style={{ transformOrigin: piece.origine }} />
            </picture>
            <figcaption className="maison-legende">{piece.texte}</figcaption>
          </figure>
        ))}
        <div className="maison-eclat" aria-hidden="true" />
        <p className="maison-mention">{maison.mention}</p>
      </div>
    </section>
  );
}
