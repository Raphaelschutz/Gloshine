// Bonhomme au trait, une scène par étape de « Comment ça marche ».
// Chaque trait (data-trait) se dessine au défilement dans Scenes.tsx (DrawSVG) ; sans JavaScript
// ou avec moins de mouvement demandé, le dessin s'affiche complet.
// Les étoiles (data-brille) reprennent celles du logo.

const etoile = (x: number, y: number, r: number) =>
  `M${x},${y - r} Q${x + r * 0.12},${y - r * 0.12} ${x + r},${y} Q${x + r * 0.12},${y + r * 0.12} ${x},${y + r} Q${x - r * 0.12},${y + r * 0.12} ${x - r},${y} Q${x - r * 0.12},${y - r * 0.12} ${x},${y - r}Z`;

const scenes: { titre: string; traits: string[]; etoiles?: [number, number, number][] }[] = [
  {
    // 1. Vous demandez une visite : il téléphone.
    titre: 'Une personne téléphone pour demander une visite',
    traits: [
      'M10 150 H230',
      'M92 38 a12 12 0 1 0 0.1 0',
      'M92 62 V106',
      'M92 106 L80 148 M92 106 L104 148',
      'M92 74 L74 98',
      'M92 74 L114 68 L112 52',
      'M108 38 h9 a2 2 0 0 1 2 2 v13 a2 2 0 0 1 -2 2 h-9 a2 2 0 0 1 -2 -2 v-13 a2 2 0 0 1 2 -2Z',
      'M128 40 q7 7 0 14',
      'M136 33 q13 14 0 28',
    ],
  },
  {
    // 2. Un technicien passe chez vous : il marche jusqu'à la maison.
    titre: 'Le technicien arrive à pied devant la maison',
    traits: [
      'M10 150 H230',
      'M150 150 V102 L186 72 L222 102 V150',
      'M176 150 V122 H196 V150',
      'M104 40 a12 12 0 1 0 0.1 0',
      'M104 64 V106',
      'M104 106 L90 147 M104 106 L120 147',
      'M104 76 L88 96 M104 76 L121 92',
      'M56 84 H74 M50 98 H68',
    ],
  },
  {
    // 3. Vous recevez un devis : il tend une feuille.
    titre: 'Le technicien tend un devis',
    traits: [
      'M10 150 H230',
      'M80 38 a12 12 0 1 0 0.1 0',
      'M80 62 V106',
      'M80 106 L68 148 M80 106 L92 148',
      'M80 74 L66 100',
      'M80 74 L112 84',
      'M112 58 H138 L146 66 V104 H112 Z',
      'M118 72 H138 M118 80 H138 M118 88 H132',
      'M120 96 l5 5 l10 -11',
    ],
  },
  {
    // 4. On fait le ménage : il passe le balai, le sol brille.
    titre: 'Le ménage est fait, le sol brille',
    traits: [
      'M10 150 H230',
      'M84 38 a12 12 0 1 0 0.1 0',
      'M84 62 V106',
      'M84 106 L72 148 M84 106 L96 148',
      'M84 74 L118 80 M84 74 L122 100',
      'M112 52 L138 140',
      'M126 146 H154 L148 136 H132 Z',
      'M166 146 H182 M192 146 H208',
    ],
    etoiles: [
      [186, 96, 13],
      [212, 70, 8],
      [168, 66, 6],
    ],
  },
];

export function Bonhomme({ etape }: { etape: number }) {
  const scene = scenes[etape];
  if (!scene) return null;
  return (
    <svg className="bonhomme" viewBox="0 0 240 160" role="img" aria-label={scene.titre}>
      {scene.traits.map((d, i) => (
        <path key={i} d={d} data-trait className={i === 0 ? 'sol' : undefined} />
      ))}
      {scene.etoiles?.map(([x, y, r], i) => (
        <path key={`e${i}`} d={etoile(x, y, r)} data-brille />
      ))}
    </svg>
  );
}
