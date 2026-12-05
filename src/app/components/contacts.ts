// Coordonnées de contact Healthy Page.
// Centralisées ici pour éviter d'éparpiller les numéros dans les écrans.
// Un numéro vide ('') doit masquer / désactiver le bouton côté UI.

export const CONTACTS = {
  // Cellule support principale (téléphone) — format affiché
  supportPhone: '01 44 42 45 71',
  // Version internationale pour les liens tel: (indicatif Bénin +229)
  supportPhoneIntl: '+2290144424571',
  // WhatsApp (format wa.me sans le +)
  supportWhatsapp: '2290144424571',
  // Email principal
  enterpriseEmail: 'ippooz.up.2@gmail.com',
  // Numéro de la marraine "Carnet Femmes"
  marraineWhatsapp: '2290144424571',
  // Localisation physique
  location: 'Parakou, Borgou, Bénin',
} as const;

// Réseaux sociaux. Laisser '' pour masquer un réseau côté UI.
export const SOCIALS = {
  whatsapp: 'https://wa.me/2290144424571',
  facebook: 'https://facebook.com/healthypage',
  tiktok: 'https://tiktok.com/@healthypage',
  instagram: 'https://instagram.com/healthypage',
  linkedin: 'https://linkedin.com/company/healthypage',
  x: 'https://x.com/healthypage',
} as const;

export function telHref(num: string | undefined | null): string | undefined {
  if (!num) return undefined;
  return `tel:${num}`;
}

export function waHref(num: string | undefined | null, text?: string): string | undefined {
  if (!num) return undefined;
  const t = text ? `?text=${encodeURIComponent(text)}` : '';
  return `https://wa.me/${num}${t}`;
}

export function hasContact(num: string | undefined | null): num is string {
  return typeof num === 'string' && num.trim().length > 0;
}
