import {
  AYURVEDIC_PRODUCT_NAMES,
  chance,
  createRng,
  padId,
  pick,
  placeholderImageUrl,
  PRODUCT_CATEGORIES,
  PRODUCT_INGREDIENTS,
  PRODUCT_TAGS,
  randomFloat,
  randomInt,
  sampleSubset,
} from './faker';

export interface MockCategory {
  id: string;
  name: string;
  slug: string;
}

export interface MockProduct {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  price: number;
  discountedPrice: number | null;
  stockQuantity: number;
  images: string[];
  tags: string[];
  ingredients: string;
  rating: number;
  isActive: boolean;
  updatedAt: string;
}

export interface GenerateProductsOptions {
  seed?: number;
  referenceDate?: Date;
}

const DEFAULT_SEED = 200_501;
const DEFAULT_REFERENCE_DATE = new Date('2026-07-05T00:00:00.000Z');

const MIN_PRICE = 99;
const MAX_PRICE = 2499;
const PRICE_DECIMALS = 2;
const DISCOUNT_PROBABILITY = 0.35;
const MIN_DISCOUNT_FACTOR = 0.6;
const MAX_DISCOUNT_FACTOR = 0.9;
const MIN_STOCK = 0;
const MAX_STOCK = 500;
const OUT_OF_STOCK_PROBABILITY = 0.06;
const MIN_RATING = 3;
const MAX_RATING = 5;
const RATING_DECIMALS = 1;
const INACTIVE_PROBABILITY = 0.03;
const MIN_IMAGE_COUNT = 1;
const MAX_IMAGE_COUNT = 4;
const IMAGE_SIZE = 400;
const MIN_INGREDIENT_COUNT = 2;
const MAX_INGREDIENT_COUNT = 5;
const MIN_TAG_COUNT = 1;
const MAX_TAG_COUNT = 4;

const DESCRIPTION_TEMPLATES = [
  'A time-tested Ayurvedic formulation crafted from authentic herbal ingredients.',
  'Supports overall wellness as part of a balanced daily routine.',
  'Prepared using traditional methods for maximum potency and purity.',
  'A trusted household remedy passed down through generations.',
  'Formulated under AYUSH guidelines for safe, everyday use.',
] as const;

export function generateCategories(): MockCategory[] {
  return PRODUCT_CATEGORIES.map(category => ({
    id: `category-${category.slug}`,
    name: category.name,
    slug: category.slug,
  }));
}

export function generateProducts(
  count: number,
  options: GenerateProductsOptions = {},
): MockProduct[] {
  const rng = createRng(options.seed ?? DEFAULT_SEED);
  const referenceDate = options.referenceDate ?? DEFAULT_REFERENCE_DATE;
  const categories = generateCategories();
  const products: MockProduct[] = [];

  for (let index = 1; index <= count; index += 1) {
    const id = padId('product', index);
    const category = pick(rng, categories);
    const price = randomFloat(rng, MIN_PRICE, MAX_PRICE, PRICE_DECIMALS);
    const hasDiscount = chance(rng, DISCOUNT_PROBABILITY);
    const discountedPrice = hasDiscount
      ? randomFloat(rng, price * MIN_DISCOUNT_FACTOR, price * MAX_DISCOUNT_FACTOR, PRICE_DECIMALS)
      : null;
    const stockQuantity = chance(rng, OUT_OF_STOCK_PROBABILITY)
      ? 0
      : randomInt(rng, MIN_STOCK, MAX_STOCK);
    const images = Array.from(
      {length: randomInt(rng, MIN_IMAGE_COUNT, MAX_IMAGE_COUNT)},
      (_, imageIndex) =>
        placeholderImageUrl(`${id}-image-${imageIndex + 1}`, IMAGE_SIZE, IMAGE_SIZE),
    );

    products.push({
      id,
      name: pick(rng, AYURVEDIC_PRODUCT_NAMES),
      description: pick(rng, DESCRIPTION_TEMPLATES),
      categoryId: category.id,
      price,
      discountedPrice,
      stockQuantity,
      images,
      tags: sampleSubset(rng, PRODUCT_TAGS, MIN_TAG_COUNT, MAX_TAG_COUNT),
      ingredients: sampleSubset(
        rng,
        PRODUCT_INGREDIENTS,
        MIN_INGREDIENT_COUNT,
        MAX_INGREDIENT_COUNT,
      ).join(', '),
      rating: randomFloat(rng, MIN_RATING, MAX_RATING, RATING_DECIMALS),
      isActive: !chance(rng, INACTIVE_PROBABILITY),
      updatedAt: referenceDate.toISOString(),
    });
  }

  return products;
}
