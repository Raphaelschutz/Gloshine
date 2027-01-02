'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

// Un trait qui descend tout le long du site en serpentant entre les sections, tiré au défilement
// par une petite raclette. Décor seulement : aria-hidden, aucun clic capté, passe derrière le texte
// (les .wrap sont au-dessus). Rien n'est créé quand le visiteur demande moins de mouvement.
export function Trait() {
  const svg = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const el = svg.current!;
    const main = el.parentElement as HTMLElement;
    const trait = el.querySelector<SVGPathElement>('.trait-ligne')!;
    const raclette = el.querySelector<SVGGElement>('.trait-raclette')!;
    const mm = gsap.matchMedia();
    let timer: number | undefined;

    const dessiner = () => {
      const largeur = main.clientWidth;
      const hauteur = main.scrollHeight;
      el.setAttribute('viewBox', `0 0 ${largeur} ${hauteur}`);
      el.style.height = `${hauteur}px`;

      // Un point par section, à gauche puis à droite, dans la marge. La courbe traverse entre deux sections.
      const marge = largeur < 700 ? 14 : Math.max(40, largeur * 0.05);
      const sections = Array.from(main.querySelectorAll<HTMLElement>(':scope > section'));
      const points = sections.map((s, i) => ({
        x: i % 2 === 0 ? largeur - marge : marge,
        y: s.offsetTop + s.offsetHeight * 0.5,
      }));
      if (points.length < 2) return false;
      points[0].y = sections[0].offsetTop + sections[0].offsetHeight * 0.35;
      let d = `M${points[0].x},${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const dy = (b.y - a.y) * 0.55;
        d += ` C${a.x},${a.y + dy} ${b.x},${b.y - dy} ${b.x},${b.y}`;
      }
      trait.setAttribute('d', d);
      return true;
    };

    const animer = () => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!dessiner()) return;
        el.classList.add('is-actif');
        const scroll = { trigger: main, start: 'top top', end: 'bottom bottom', scrub: 0.8 };
        gsap.fromTo(trait, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: scroll });
        gsap.to(raclette, {
          ease: 'none',
          motionPath: { path: trait, align: trait, alignOrigin: [0.5, 0.5], autoRotate: 90 },
          scrollTrigger: { ...scroll },
        });
        gsap.fromTo('.trait-etoile', { scale: 0.4, opacity: 0.3, transformOrigin: '50% 50%' }, { scale: 1.1, opacity: 1, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.45 });
        return () => el.classList.remove('is-actif');
      });
    };

    animer();
    // Les hauteurs changent (polices, images, taille de fenêtre) : on redessine le trait.
    const refaire = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        mm.revert();
        animer();
        ScrollTrigger.refresh();
      }, 200);
    };
    const observe = new ResizeObserver(refaire);
    observe.observe(main);
    return () => {
      observe.disconnect();
      window.clearTimeout(timer);
      mm.revert();
    };
  });

  return (
    <svg ref={svg} className="trait-site" aria-hidden="true" focusable="false">
      <path className="trait-ligne" />
      <g className="trait-raclette">
        {/* Raclette vue de dessus : la lame (perpendiculaire au trait) et le manche. */}
        <rect x="-15" y="-3" width="30" height="6" rx="3" className="trait-lame" />
        <path d="M0,-3 V-20" className="trait-manche" />
        <circle cx="0" cy="-21" r="2.5" className="trait-bout" />
        {/* Petites étoiles du logo qui scintillent derrière la lame : le trait « brille » après le passage. */}
        <path className="trait-etoile" d="M12,8 Q12.6,11.4 16,12 Q12.6,12.6 12,16 Q11.4,12.6 8,12 Q11.4,11.4 12,8Z" />
        <path className="trait-etoile" d="M-13,14 Q-12.5,16.5 -10,17 Q-12.5,17.5 -13,20 Q-13.5,17.5 -16,17 Q-13.5,16.5 -13,14Z" />
      </g>
    </svg>
  );
}
