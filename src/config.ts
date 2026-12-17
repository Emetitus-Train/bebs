// ===== EDIT YOUR BUSINESS DETAILS HERE =====
export type Review = { name: string; rating: number; text: string }

export const site = {
  name: 'Bebs Barbing Salon',
  motto: 'We give the perfect style tailored to your fashion taste',
  phoneDisplay: '+234 703 965 5448',
  phoneTel: '+2347039655448',
  whatsapp: '2347039655448', // international format, no + or spaces
  address: '12 Ajelanwa, Fatade Bus Stop, Ipaja, Lagos, Nigeria',
  hours: { open: '09:00', close: '20:00', label: 'Every day, 9am to 8pm' },
  timezone: 'Africa/Lagos',
  // Optional: set exact coordinates for a precise map pin, e.g. { lat: 6.5806, lng: 3.2514 }
  coords: null as { lat: number; lng: number } | null,
  // Optional: paste your Google review link to show a "Review on Google" button
  googleReviewUrl: '',
  // Prices in naira: typical Lagos barber rates. Replace with your real prices.
  services: [
    { name: 'Haircut', note: 'Clean cut with line-up', price: 1500 },
    { name: 'Skin fade', note: 'Low, mid or high fade', price: 1500 },
    { name: "Kids' cut", note: 'Ages 12 and under', price:  1000},
    { name: 'Beard trim', note: 'Shaped and lined', price: 1500 },
    { name: 'Clean shave', note: 'Hot towel finish', price: 2000 },
    { name: 'Haircut and beard', note: 'Full grooming combo', price: 4000 },
    { name: 'Hair dye', note: 'Black or colour', price:  3000},
    { name: 'Hair wash', note: 'Wash and style', price: 3000 },
  ],
  // Add approved customer reviews here. Leave empty until you have real ones.
  reviews: [] as Review[],
}
