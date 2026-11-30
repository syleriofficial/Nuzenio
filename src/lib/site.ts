export const site = {
  name: 'Nuzenio',
  tagline: 'हिंदी में ज्ञान की दुनिया',
  description: 'ज्ञान, विज्ञान, इतिहास, जीवनशैली, शिक्षा और रोजमर्रा की उपयोगी जानकारी सरल हिंदी में।',
  indexing: import.meta.env.PUBLIC_INDEXING_ENABLED === 'true',
};
export const categories = [
  { slug: 'knowledge', title: 'ज्ञान', description: 'दुनिया और समाज को समझने वाली रोचक जानकारी।', number: '01' },
  { slug: 'science', title: 'विज्ञान', description: 'प्रकृति, अंतरिक्ष और विज्ञान के पीछे की कहानी।', number: '02' },
  { slug: 'history', title: 'इतिहास', description: 'सभ्यताओं, समाज और अतीत की पड़ताल।', number: '03' },
  { slug: 'lifestyle', title: 'जीवनशैली', description: 'आदतें, व्यक्तित्व और रोजमर्रा का बेहतर जीवन।', number: '04' },
  { slug: 'education', title: 'शिक्षा', description: 'सीखने, पढ़ने और नए कौशल विकसित करने की दिशा।', number: '05' },
  { slug: 'guides', title: 'उपयोगी जानकारी', description: 'रोजमर्रा के सवालों के व्यावहारिक और स्पष्ट जवाब।', number: '06' },
] as const;
export type CategorySlug = typeof categories[number]['slug'];
