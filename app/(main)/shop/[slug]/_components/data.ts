export interface Review {
  id: number;
  name: string;
  country: string;
  rating: number;
  date: string;
  text: string;
  isVerified: boolean;
  helpful: number;
  unhelpful: number;
}

export interface RatingDistribution {
  stars: number;
  count: number;
  percentage: number;
}

export const ratingDistribution: RatingDistribution[] = [
  { stars: 5, count: 11099, percentage: 89 },
  { stars: 4, count: 1015, percentage: 8.2 },
  { stars: 3, count: 207, percentage: 1.7 },
  { stars: 2, count: 64, percentage: 0.5 },
  { stars: 1, count: 88, percentage: 0.7 },
];

export const topics = [
  "acne",
  "ingredients",
  "pain",
  "bloating",
  "symptoms",
  "results",
  "stomach",
  "taste",
];

export const reviewsData: Review[] = [
  {
    id: 1,
    name: "Kathy",
    country: "US",
    rating: 5,
    date: "05/07/26",
    text: "Although I feel 'lighter' in my belly since beginning the supplement, my husband has a much more noticeable improvement. He usually has to 'run' to the bathroom, but that seems to have lessened a great deal.",
    isVerified: false,
    helpful: 0,
    unhelpful: 0,
  },
  {
    id: 2,
    name: "Si",
    country: "US",
    rating: 5,
    date: "05/07/26",
    text: "I felt amazing after one dose. My bloating was gone.",
    isVerified: true,
    helpful: 0,
    unhelpful: 0,
  },
  {
    id: 3,
    name: "Aly",
    country: "US",
    rating: 5,
    date: "05/07/26",
    text: "My favorite probiotic for my whole family!!",
    isVerified: true,
    helpful: 0,
    unhelpful: 0,
  },
  {
    id: 4,
    name: "Marisa M.",
    country: "US",
    rating: 5,
    date: "05/07/26",
    text: "I absolutely LOVE any Seed product and have been a loyal customer and advocate for Seed for a few years now. The synbiotic has truly changed my body to feel at its most optimal state more than I could imagine! I'm always talking about this incredible brand to friends and family or whenever I can spr...",
    isVerified: true,
    helpful: 0,
    unhelpful: 0,
  },
  {
    id: 5,
    name: "Brendan R.",
    country: "US",
    rating: 5,
    date: "05/06/26",
    text: "I've been taking DS-01 for IBS for about 6 years now, and I genuinely could not do without it. When I started taking it I remember thinking 'wow is this what feeling normal is like'. Amazing product that has, in no uncertain terms, genuinely improved my quality of life by resolving my IBS symptoms.",
    isVerified: true,
    helpful: 0,
    unhelpful: 0,
  },
];
