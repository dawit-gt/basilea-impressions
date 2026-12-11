export const site = {
  name: 'Basilea Impressions',
  legalName: 'Basilea Impression Trading PLC',
  email: 'basileaimpressions@gmail.com',
  phones: ['+251712352239', '+251966799649', '+251985850298'], // first = primary
  whatsapp: 'https://wa.me/251712352239',
  telegram: 'https://t.me/basileiaimpressions',
  instagram: 'https://www.instagram.com/basilea_impressions',
  tiktok: 'https://www.tiktok.com/@basilea.impressions',
};

export const primaryPhone = site.phones[0];
export const formatPhone = (p: string) =>
  p.replace(/^\+251(\d{3})(\d{3})(\d{3})$/, '+251 $1 $2 $3');