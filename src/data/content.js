/**
 * All imagery is illustrative sample photography used only for this concept preview.
 * No real store inventory, prices, availability or contact details are represented.
 */

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'New Arrivals', to: '/#new-arrivals' },
  { label: 'Collections', to: '/#collections' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
]

export const products = [
  {
    slug: 'elegant-tops',
    name: 'Elegant Tops',
    description: 'Refined silhouettes and soft detailing for effortless everyday styling.',
    image: '/images/product-tops.webp',
    alt: 'Illustrative fashion photograph of an elegant women’s top',
    story:
      'A considered edit of tops imagined around clean lines, tactile fabrics and easy layering — the kind of pieces that move quietly from day to evening.',
    looks: ['/images/product-tops.webp', '/images/gallery-modern.webp', '/images/gallery-detail.webp'],
  },
  {
    slug: 'casual-dresses',
    name: 'Casual Dresses',
    description: 'Relaxed shapes and easy prints made for sunshine, errands and everything between.',
    image: '/images/product-dresses.webp',
    alt: 'Illustrative fashion photograph of a casual women’s dress',
    story:
      'An imagined collection of unfussy dresses: light, comfortable and made for days that call for a little polish without any fuss.',
    looks: ['/images/product-dresses.webp', '/images/gallery-casual.webp', '/images/hero-detail.webp'],
  },
  {
    slug: 'coord-sets',
    name: 'Co-ord Sets',
    description: 'Matching separates that bring a polished point of view to casual dressing.',
    image: '/images/product-coords.webp',
    alt: 'Illustrative fashion photograph of a women’s co-ord set',
    story:
      'Co-ords are imagined as the shortcut to a complete look — wear the set together, or let each piece find its own place in your wardrobe.',
    looks: ['/images/product-coords.webp', '/images/collection-modern.webp', '/images/gallery-everyday.webp'],
  },
  {
    slug: 'western-wear',
    name: 'Western Wear',
    description: 'Modern cuts and contemporary staples with a quietly confident feel.',
    image: '/images/product-western.webp',
    alt: 'Illustrative fashion photograph of contemporary women’s western wear',
    story:
      'A broad, contemporary edit of western pieces — thoughtful basics, relaxed tailoring and the simple joy of getting dressed.',
    looks: ['/images/product-western.webp', '/images/gallery-modern.webp', '/images/collection-casual.webp'],
  },
  {
    slug: 'trendy-shirts',
    name: 'Trendy Shirts',
    description: 'Crisp shirting with relaxed details, from balanced neutrals to softer tones.',
    image: '/images/product-shirts.webp',
    alt: 'Illustrative fashion photograph of a women’s shirt',
    story:
      'Shirting imagined with a little more personality: relaxed shapes, considered collars and the kind of fit that works layered or alone.',
    looks: ['/images/product-shirts.webp', '/images/collection-everyday.webp', '/images/product-tops.webp'],
  },
  {
    slug: 'party-wear',
    name: 'Party Wear',
    description: 'Statement textures and evening-ready pieces for the moments worth dressing for.',
    image: '/images/product-party.webp',
    alt: 'Illustrative fashion photograph of women’s party wear',
    story:
      'An evening edit built around movement and light — imagined for dinners, celebrations and any occasion that asks for something special.',
    looks: ['/images/product-party.webp', '/images/collection-party.webp', '/images/gallery-occasion.webp'],
  },
]

export const collections = [
  {
    slug: 'everyday-essentials',
    name: 'Everyday Essentials',
    caption: 'The pieces you reach for, again and again.',
    image: '/images/collection-everyday.webp',
    alt: 'Illustrative editorial image for an everyday essentials collection',
  },
  {
    slug: 'casual-chic',
    name: 'Casual Chic',
    caption: 'Easy dressing with a considered finish.',
    image: '/images/collection-casual.webp',
    alt: 'Illustrative editorial image for a casual chic collection',
  },
  {
    slug: 'party-collection',
    name: 'Party Collection',
    caption: 'A little shine for the evenings that matter.',
    image: '/images/collection-party.webp',
    alt: 'Illustrative editorial image for a party collection',
  },
  {
    slug: 'modern-western-wear',
    name: 'Modern Western Wear',
    caption: 'Contemporary lines, effortless confidence.',
    image: '/images/collection-modern.webp',
    alt: 'Illustrative editorial image for a modern western wear collection',
  },
]

export const gallery = [
  {
    image: '/images/gallery-everyday.webp',
    alt: 'Illustrative everyday fashion look',
    label: 'Everyday looks',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/images/gallery-modern.webp',
    alt: 'Illustrative modern fashion outfit',
    label: 'Modern outfits',
    ratio: 'aspect-[3/4]',
  },
  {
    image: '/images/gallery-casual.webp',
    alt: 'Illustrative casual fashion look',
    label: 'Casual fashion',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/images/gallery-occasion.webp',
    alt: 'Illustrative occasion wear look',
    label: 'Occasion wear',
    ratio: 'aspect-[3/4]',
  },
  {
    image: '/images/gallery-detail.webp',
    alt: 'Illustrative contemporary fashion styling',
    label: 'Modern outfits',
    ratio: 'aspect-[4/5]',
  },
  {
    image: '/images/hero-detail.webp',
    alt: 'Illustrative styled fashion detail',
    label: 'Occasion wear',
    ratio: 'aspect-[3/4]',
  },
]

export const features = [
  {
    number: '01',
    title: 'Curated Fashion Collections',
    text: 'An imagined edit of silhouettes, textures and tones that makes choosing easier and styling more interesting.',
    icon: 'sparkles',
  },
  {
    number: '02',
    title: 'Styles for Different Occasions',
    text: 'From relaxed daytime dressing to evening plans — explore ideas grouped around the way you actually get dressed.',
    icon: 'shirt',
  },
  {
    number: '03',
    title: 'Personalised Store Enquiries',
    text: 'Have something in mind? This concept suggests a simple way to ask about styles once real contact details are in place.',
    icon: 'message',
  },
]

export const store = {
  name: 'Fashion Icon',
  area: 'Sanpada, Sector 17',
  city: 'Navi Mumbai, Maharashtra',
  contactPlaceholder: 'Contact details to be confirmed',
  instagramPlaceholder: 'Instagram handle to be confirmed',
  whatsappPlaceholder: 'WhatsApp link to be confirmed',
}
