import type { NextConfig } from 'next';

// GITHUB_PAGES=1 : export statique de test sur https://raphaelschutz.github.io/Gloshine/ (formulaire inactif, non indexé).
// OVH=1 : export statique pour https://gloshinecleaning.be (formulaire envoyé par devis.php, indexé par Google).
// Sans variable : le site tourne normalement en local (avec la route /api/devis).
const pages = process.env.GITHUB_PAGES === '1';
const ovh = process.env.OVH === '1';
const basePath = pages ? '/Gloshine' : '';

const nextConfig: NextConfig = {
  ...((pages || ovh) && { output: 'export', basePath, trailingSlash: true, images: { unoptimized: true } }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC: pages ? '1' : '',
    NEXT_PUBLIC_FORM_ENDPOINT: ovh ? '/devis.php' : '/api/devis',
    NEXT_PUBLIC_PROD: ovh ? '1' : '',
  },
};

export default nextConfig;
