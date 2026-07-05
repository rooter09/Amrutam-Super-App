export type RNG = () => number;

/** Deterministic PRNG (mulberry32) — same seed always produces the same stream. */
export function createRng(seed: number): RNG {
  let state = seed >>> 0;
  return function mulberry32(): number {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Derives an independent-but-deterministic sub-seed from a base seed and a label. */
export function deriveSeed(baseSeed: number, label: string): number {
  let hash = baseSeed >>> 0;
  for (let i = 0; i < label.length; i += 1) {
    hash = (Math.imul(hash ^ label.charCodeAt(i), 0x01000193) >>> 0) + 1;
  }
  return hash >>> 0;
}

export function randomInt(rng: RNG, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function randomFloat(rng: RNG, min: number, max: number, decimals = 2): number {
  const value = rng() * (max - min) + min;
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function chance(rng: RNG, probability: number): boolean {
  return rng() < probability;
}

export function pick<T>(rng: RNG, items: readonly T[]): T {
  const index = Math.floor(rng() * items.length);
  const item = items[index];
  if (item === undefined) throw new Error('pick() called with an empty array');
  return item;
}

/** Samples `count` distinct items from `items` without replacement (order preserved by draw order). */
export function pickMultiple<T>(rng: RNG, items: readonly T[], count: number): T[] {
  const pool = [...items];
  const result: T[] = [];
  const total = Math.min(count, pool.length);

  for (let i = 0; i < total; i += 1) {
    const index = Math.floor(rng() * pool.length);
    const [item] = pool.splice(index, 1);
    if (item !== undefined) result.push(item);
  }

  return result;
}

export function sampleSubset<T>(rng: RNG, items: readonly T[], min: number, max: number): T[] {
  const count = randomInt(rng, min, Math.min(max, items.length));
  return pickMultiple(rng, items, count);
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

export function padId(prefix: string, index: number, width = 6): string {
  return `${prefix}-${String(index).padStart(width, '0')}`;
}

const PLACEHOLDER_IMAGE_HOST = 'https://picsum.photos/seed';

/** Deterministic placeholder image URL — same seedKey always resolves to the same image. */
export function placeholderImageUrl(seedKey: string, width = 400, height = 400): string {
  return `${PLACEHOLDER_IMAGE_HOST}/${encodeURIComponent(seedKey)}/${width}/${height}`;
}

/** Throws if any item's `id` is duplicated — a hard guarantee, not just a low-probability assumption. */
export function assertUniqueIds(items: readonly {id: string}[], label: string): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) throw new Error(`Duplicate ${label} id detected: ${item.id}`);
    seen.add(item.id);
  }
}

export const INDIAN_MALE_FIRST_NAMES = [
  'Aarav',
  'Vivaan',
  'Aditya',
  'Vihaan',
  'Arjun',
  'Reyansh',
  'Krishna',
  'Ishaan',
  'Rohan',
  'Kabir',
  'Aryan',
  'Dhruv',
  'Karan',
  'Nikhil',
  'Rahul',
  'Siddharth',
  'Varun',
  'Yash',
  'Abhishek',
  'Manoj',
  'Amit',
  'Deepak',
  'Gaurav',
  'Harish',
  'Jatin',
  'Mahesh',
  'Naveen',
  'Prakash',
  'Ramesh',
  'Sanjay',
  'Suresh',
  'Vikram',
] as const;

export const INDIAN_FEMALE_FIRST_NAMES = [
  'Anaya',
  'Diya',
  'Saanvi',
  'Ananya',
  'Ishita',
  'Kavya',
  'Meera',
  'Pooja',
  'Priya',
  'Riya',
  'Sneha',
  'Tanvi',
  'Nisha',
  'Divya',
  'Kritika',
  'Lavanya',
  'Neha',
  'Radhika',
  'Shreya',
  'Swati',
  'Anjali',
  'Bhavna',
  'Chitra',
  'Geeta',
  'Indira',
  'Jyoti',
  'Kalpana',
  'Lakshmi',
  'Madhuri',
  'Rekha',
] as const;

export const INDIAN_FIRST_NAMES = [
  ...INDIAN_MALE_FIRST_NAMES,
  ...INDIAN_FEMALE_FIRST_NAMES,
] as const;

export const INDIAN_LAST_NAMES = [
  'Sharma',
  'Verma',
  'Gupta',
  'Malhotra',
  'Kapoor',
  'Chopra',
  'Mehra',
  'Bhatt',
  'Joshi',
  'Rao',
  'Reddy',
  'Nair',
  'Menon',
  'Pillai',
  'Iyer',
  'Iyengar',
  'Patel',
  'Shah',
  'Desai',
  'Trivedi',
  'Mishra',
  'Tiwari',
  'Pandey',
  'Dubey',
  'Singh',
  'Yadav',
  'Chauhan',
  'Rathore',
  'Kulkarni',
  'Deshmukh',
  'Bose',
  'Chatterjee',
  'Banerjee',
  'Mukherjee',
  'Das',
  'Ghosh',
  'Nayar',
  'Warrier',
  'Achar',
  'Bhat',
] as const;

export const AYURVEDIC_SPECIALIZATIONS = [
  'Kayachikitsa (General Medicine)',
  'Panchakarma',
  'Shalya Tantra (Ayurvedic Surgery)',
  'Shalakya Tantra (ENT & Ophthalmology)',
  'Prasuti Tantra & Stri Roga (Gynecology)',
  'Kaumarabhritya (Pediatrics)',
  'Agada Tantra (Toxicology)',
  'Rasayana (Rejuvenation Therapy)',
  'Swasthavritta (Preventive Medicine)',
  'Dravyaguna Vigyan (Pharmacology)',
  'Nadi Pariksha (Pulse Diagnosis)',
  'Manas Roga (Ayurvedic Psychiatry)',
] as const;

export const DOCTOR_QUALIFICATIONS = [
  'BAMS',
  'BAMS, MD (Ayurveda)',
  'BAMS, MS (Ayurveda)',
  'BAMS, PhD (Ayurveda)',
  'BAMS, MD (Panchakarma)',
  'BAMS, Fellowship in Rasashastra',
] as const;

export const SPOKEN_LANGUAGES = [
  'English',
  'Hindi',
  'Sanskrit',
  'Malayalam',
  'Tamil',
  'Telugu',
  'Kannada',
  'Bengali',
  'Marathi',
  'Gujarati',
  'Punjabi',
  'Odia',
] as const;

export const DOCTOR_REVIEW_COMMENTS = [
  'Very patient and explained the treatment plan clearly.',
  'Consultation helped a lot with my digestion issues.',
  'Great experience, would recommend to family and friends.',
  'The doctor took time to understand my Prakriti before prescribing.',
  'Panchakarma therapy suggested here worked wonders for my back pain.',
  'Very knowledgeable about herbal alternatives to allopathic medicine.',
  'Follow-up care was excellent and easy to schedule.',
  'Clinic was clean and the staff were courteous.',
  'Diet plan alongside medicines made a real difference.',
  'Waited a bit long, but the consultation quality was worth it.',
  'Clear instructions on dosage and lifestyle changes.',
  'Helped manage my stress and sleep with Rasayana therapy.',
] as const;

export const AYURVEDIC_PRODUCT_NAMES = [
  'Chyawanprash',
  'Triphala Churna',
  'Ashwagandha Capsules',
  'Brahmi Ghrita',
  'Dashmoolarishta',
  'Neem Tablets',
  'Giloy Juice',
  'Kumkumadi Tailam',
  'Amla Candy',
  'Sitopaladi Churna',
  'Ashwagandharishta',
  'Trifala Guggul',
  'Shatavari Kalpa',
  'Punarnava Mandur',
  'Saraswatarishta',
  'Mahasudarshan Churna',
  'Himalayan Shilajit Resin',
  'Karela Jamun Juice',
  'Liv Detox Syrup',
  'Stress Relief Tablets',
  'Joint Pain Relief Oil',
  'Hair Growth Bhringraj Oil',
  'Aloe Vera Gel',
  'Turmeric Curcumin Capsules',
  'Skin Glow Face Pack',
  'Diabetes Care Churna',
  'Immunity Booster Kadha Mix',
  'Digestive Aid Churna',
  'Cold & Cough Syrup',
  'Sleep Well Herbal Tea',
] as const;

export const PRODUCT_CATEGORIES = [
  {name: 'Immunity', slug: 'immunity'},
  {name: 'Digestive Health', slug: 'digestive-health'},
  {name: 'Skin Care', slug: 'skin-care'},
  {name: 'Hair Care', slug: 'hair-care'},
  {name: 'Respiratory Care', slug: 'respiratory-care'},
  {name: 'Joint & Muscle Care', slug: 'joint-muscle-care'},
  {name: "Women's Health", slug: 'womens-health'},
  {name: "Men's Health", slug: 'mens-health'},
  {name: 'Diabetes Care', slug: 'diabetes-care'},
  {name: 'Stress & Sleep', slug: 'stress-sleep'},
] as const;

export const PRODUCT_INGREDIENTS = [
  'Ashwagandha',
  'Tulsi',
  'Neem',
  'Amla',
  'Giloy',
  'Brahmi',
  'Shatavari',
  'Guggul',
  'Triphala',
  'Haritaki',
  'Bibhitaki',
  'Mulethi',
  'Sonth (Dry Ginger)',
  'Haldi (Turmeric)',
  'Bhringraj',
  'Shankhpushpi',
  'Punarnava',
  'Kutki',
  'Manjistha',
  'Vidanga',
] as const;

export const PRODUCT_TAGS = [
  'organic',
  'sugar-free',
  'vegan',
  'immunity-booster',
  'ayush-certified',
  'gluten-free',
  'no-preservatives',
  'clinically-tested',
  'bestseller',
  'new-arrival',
] as const;

export const PRESCRIPTION_MEDICINE_NAMES = [
  'Triphala Churna',
  'Ashwagandha Tablet',
  'Dashmoolarishta',
  'Sitopaladi Churna',
  'Talisadi Churna',
  'Hingvastak Churna',
  'Chandraprabha Vati',
  'Arogyavardhini Vati',
  'Punarnavadi Kadha',
  'Yograj Guggul',
  'Kanchnar Guggul',
  'Saptamrit Loha',
  'Avipattikar Churna',
  'Gandhak Rasayan',
  'Trikatu Churna',
  'Brahmi Vati',
] as const;

export const PRESCRIPTION_DOSAGE_INSTRUCTIONS = [
  '1 tablet twice daily after food',
  '2 tablets thrice daily before food',
  '1 teaspoon with warm water, twice daily',
  '1 capsule at bedtime with milk',
  'Half teaspoon with honey, twice daily',
  '2 teaspoons after meals, thrice daily',
  '1 tablet in the morning on an empty stomach',
  '5 ml with lukewarm water, twice daily',
] as const;

export const LAB_REPORT_TITLES = [
  'Complete Blood Count (CBC)',
  'Lipid Profile',
  'Thyroid Function Panel',
  'Liver Function Test',
  'Kidney Function Test',
  'Prakriti Analysis Report',
  'Fasting Blood Glucose',
  'HbA1c Test',
  'Vitamin D Profile',
  'Vitamin B12 Test',
] as const;

export const LAB_REPORT_SUMMARIES = [
  'All parameters within normal range.',
  'Mild deviation noted; dietary correction advised.',
  'Follow-up recommended in 3 months.',
  'Results consistent with prior report.',
  'Slightly elevated levels; lifestyle changes suggested.',
] as const;

export const IMAGING_TITLES = [
  'X-Ray Chest (PA View)',
  'Ultrasound Abdomen',
  'X-Ray Lumbar Spine',
  'MRI Knee Joint',
  'Ultrasound Pelvis',
  'X-Ray Cervical Spine',
] as const;

export const IMAGING_SUMMARIES = [
  'No significant abnormality detected.',
  'Mild degenerative changes noted.',
  'Findings correlate with clinical symptoms.',
  'Follow-up imaging advised in 6 months.',
] as const;

export const VACCINE_NAMES = [
  'BCG',
  'Hepatitis B',
  'OPV (Oral Polio Vaccine)',
  'DTP (Diphtheria-Tetanus-Pertussis)',
  'MMR (Measles-Mumps-Rubella)',
  'Typhoid Conjugate Vaccine',
  'Influenza',
  'Covid-19 (Covishield)',
  'Covid-19 (Covaxin)',
  'Tetanus Toxoid Booster',
  'Pneumococcal Conjugate Vaccine',
  'Varicella (Chickenpox)',
] as const;

export const ALLERGY_NAMES = [
  'Dust mites',
  'Pollen',
  'Peanuts',
  'Shellfish',
  'Penicillin',
  'Sulfa drugs',
  'Milk',
  'Soy',
  'Latex',
  'Ragweed',
  'Wheat/Gluten',
  'Egg',
] as const;
