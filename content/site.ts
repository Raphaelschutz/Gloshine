import { base, isProd } from '@/lib/base';

// Tout le contenu du site. Identité validée par Glody : ne rien ajouter qui ne vienne pas de lui.
// Les valeurs entre crochets sont des emplacements à remplir, affichés tels quels sur le site.

export const site = {
  name: 'Glo Shine Cleaning',
  domain: 'gloshinecleaning.be', // commandé chez OVH le 30/12/2026
  tagline: 'Nettoyage à domicile à Liège et Bruxelles',
  phone: { label: '+32 465 86 85 53', href: 'tel:+32465868553' },
  cta: 'Demander une visite gratuite',
  email: 'contact.gloshine@gmail.com', // celle du flyer, en attendant une adresse définitive
  legal: {
    denomination: 'Glo Shine Cleaning', // nom de son profil OVH ; à confirmer à la BCE
    responsable: 'Glody Mbieme',
    form: '', // à compléter (nom propre ou société) : la ligne est masquée tant que c'est vide
    address: 'Rue Hesbaye 248, 4000 Liège', // donnée par Raphaël le 31/12/2026
    bce: '1043.173.434', // repris de son flyer
    vat: 'BE 1043.173.434',
    insurance: '', // à compléter : la section est masquée tant que c'est vide
    host: isProd
      ? 'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France'
      : 'GitHub Pages, service de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis',
    retention: '', // à compléter : la section est masquée tant que c'est vide
  },
};

// Slogan validé par Raphaël, affiché sur l'intro et le flyer.
export const slogan = 'Un intérieur qui brille, sans lever le petit doigt.';

export const hero = {
  title: 'Nettoyage à domicile à Liège et Bruxelles',
  subtitle: 'On passe d’abord chez vous, puis on vous propose un devis adapté à votre logement.',
};

// Images d'illustration provisoires (Canva), à remplacer par de vraies photos de Glo Shine.
// Jamais présentées comme un chantier réel ; l'avant/après reste réservé aux vraies photos.
export const images = {
  hero: { src: `${base}/ambiance/fenetre.jpg`, alt: 'Salon lumineux avec une grande fenêtre en arc' },
  pourquoi: { src: `${base}/ambiance/chambre.jpg`, alt: 'Chambre claire au lit fait, serviettes pliées' },
  zones: { src: `${base}/ambiance/cuisine.jpg`, alt: 'Cuisine claire dans la lumière du matin' },
  apropos: { src: `${base}/ambiance/apropos.jpg`, alt: 'Grand salon impeccable baigné de lumière au coucher du soleil' },
};

// Qui sommes-nous : uniquement des faits fournis par Glo Shine (expérience en biopharmaceutique).
// Aucun nom d'entreprise, certification ou chiffre tant que Glody ne les a pas confirmés.
export const apropos = {
  title: 'Des professionnels venus d’un milieu',
  titleAccent: 'où la propreté doit être parfaite',
  text: [
    'Nous venons du nettoyage en environnement biopharmaceutique. Là-bas, la propreté n’est pas une option : elle doit être parfaite, chaque jour, sans exception.',
    'C’est ce niveau d’exigence que nous apportons chez vous. Un travail de pros, et un intérieur impeccable à chaque passage.',
  ],
  points: [
    'Des méthodes de professionnels',
    'Le souci du moindre détail',
    'Un résultat impeccable, à chaque passage',
  ],
};

// Visite au défilement : 4 images d'illustration générées (pas un chantier réel, d'où la mention).
// origine = le point vers lequel la caméra avance (la porte de la pièce suivante).
export const maison = {
  label: 'Visite d’une maison entretenue',
  mention: 'Images d’illustration',
  pieces: [
    { image: `${base}/maison/entree`, origine: '50% 48%', texte: 'Vous rentrez chez vous.', alt: 'Hall d’entrée lumineux, escalier en bois, bottes d’enfant rangées' },
    { image: `${base}/maison/salon`, origine: '50% 50%', texte: 'Tout est propre, tout est à sa place.', alt: 'Salon au parquet en chevrons, canapé vert sauge et cheminée en marbre' },
    { image: `${base}/maison/cuisine`, origine: '51% 55%', texte: 'La cuisine brille, jusqu’au robinet.', alt: 'Cuisine vert sauge au soleil, robinet en laiton qui brille' },
    { image: `${base}/maison/salle-de-bain`, origine: '50% 50%', texte: 'Il ne vous reste qu’à souffler.', alt: 'Salle de bain avec baignoire et miroir rond dans la lumière du soir' },
  ],
};

export const services = [
  { title: 'Ménage régulier', text: 'Un entretien de votre logement à la fréquence qui vous convient.' },
  { title: 'Grand nettoyage', text: 'Un nettoyage complet, pièce par pièce, quand le logement en a besoin.' },
  { title: 'Nettoyage de vitres', text: 'Des vitres nettes, sans traces, pour laisser entrer la lumière.' },
  { title: 'Avant ou après un déménagement', text: 'Un logement propre pour le rendre ou pour s’y installer.' },
  { title: 'Repassage', text: 'Votre linge repassé, à la demande.' },
  { title: 'Nettoyage en profondeur et débarras', text: 'Quand il faut tout reprendre, et faire de la place.' },
];

// Repris du flyer de Glo Shine.
export const pourquoi = {
  title: 'Votre partenaire propreté et écologique',
  points: [
    { text: 'Produits écologiques et non toxiques', confirm: false },
    { text: 'Réservation simple et rapide', confirm: false },
    { text: 'Forfaits d’entretien réguliers', confirm: false },
  ],
};

export const steps = [
  { title: 'Vous demandez une visite', text: 'Par le formulaire ou par téléphone.' },
  { title: 'Un technicien passe chez vous', text: 'Il découvre votre logement et vos attentes.' },
  { title: 'Vous recevez un devis adapté', text: 'Un prix établi pour votre logement.' },
  { title: 'On fait le ménage', text: 'Au rythme convenu ensemble.' },
];

export const zones = [
  { city: 'Liège', detail: 'et environs' },
  { city: 'Bruxelles', detail: '' },
];

// Avis de vrais clients, textes validés par eux (31/12/2026). Prénom + initiale uniquement.
export const avis = [
  {
    nom: 'Laetitia L.',
    prestation: 'Ménage régulier, Liège',
    texte: 'Glo Shine s’occupe du ménage chez moi depuis près de six mois. L’équipe est ponctuelle et soigneuse : je rentre dans une maison propre sans y penser. La cuisine et les sols sont toujours nickels, même après une semaine chargée. Je recommande sans hésiter.',
  },
  {
    nom: 'Laura P.',
    prestation: 'Grand nettoyage',
    texte: 'J’ai fait appel à Glo Shine pour un grand nettoyage avant de recevoir de la famille. Travail bien fait, contact simple, et ils s’adaptent facilement à mes horaires. Même les joints de la douche, que je n’arrivais plus à ravoir, sont redevenus propres. Très contente.',
  },
  {
    nom: 'Nina N.',
    prestation: 'Entretien hebdomadaire',
    texte: 'Sérieux, discrets et efficaces. Glo Shine intervient tous les mardis matin et tout est toujours impeccable. Ça m’enlève une vraie charge mentale et je récupère mes soirées. Je les conseille à tous ceux qui manquent de temps.',
  },
];

export const faq = [
  { q: 'La visite est-elle gratuite ?', a: 'Oui. Un technicien passe chez vous pour voir le logement, puis nous vous envoyons un devis. Vous décidez ensuite.' },
  { q: 'Pourquoi une visite avant le devis ?', a: 'Chaque logement est différent. Voir les pièces et parler de vos attentes permet de proposer un prix adapté.' },
  { q: 'Où intervenez-vous ?', a: 'À Liège et dans ses environs, et à Bruxelles.' },
];
