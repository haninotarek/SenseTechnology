/**
 * Single source of truth for company contact info.
 * Update values here — they flow to Footer, Contact page, WhatsApp button, etc.
 */
export const siteConfig = {
  name: {
    en: 'Sense Technology',
    ar: 'سينس تكنولوجي',
  },
  owner: {
    en: 'Eng. Wael Elsayed Elsharkawy',
    ar: 'م. وائل السيد الشرقاوي',
  },
  /** Phone displayed to humans (with formatting). */
  phoneDisplay: '+20 106 619 4100',
  /** Phone used in tel: links — digits only, with country code. */
  phoneTel: '+201066194100',
  /** WhatsApp number — international format without + or spaces. */
  whatsapp: '201066194100',
  whatsappMessage: {
    en: "Hello, I'm interested in Sense Technology's services.",
    ar: 'السلام عليكم، عايز أستفسر عن خدمات سينس تكنولوجي.',
  },
  email: 'wss20031@hotmail.com',
  address: {
    en: 'Cairo, Egypt',
    ar: 'القاهرة، مصر',
  },
  social: {
    facebook:
      'https://www.facebook.com/share/18gXMxrm41/?mibextid=wwXIfr',
  },
  partners: {
    mantech: {
      name: 'Mantech Inc.',
      url: 'https://www.mantech-inc.com',
    },
    qatana: {
      name: {
        en: 'Quality & Innovation Technologies',
        ar: 'الجودة والابتكار للتكنولوجيا',
      },
      url: 'https://www.qatana-sci.com',
    },
  },
} as const;

/**
 * Build a WhatsApp click-to-chat URL with optional pre-filled message.
 */
export function buildWhatsAppUrl(locale: 'ar' | 'en' = 'ar'): string {
  const text = encodeURIComponent(siteConfig.whatsappMessage[locale]);
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}
