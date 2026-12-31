// Edit verified details here. Store owner-provided images under public/owner
// and enter their path below, e.g. /owner/artist.webp.
export const brand = {
  name: "Pradya's Makeover",
  founder: 'Sai Priya Nagu',
  tagline: 'Enhancing Your Natural Beauty',
  phone: '9959913609',
  founderPhoto: '',
  intro: [
    "At Pradya's Makeover, beauty begins with understanding you. Founded by Sai Priya Nagu, the brand celebrates individuality through makeup that complements your features, personal style and the moments that matter most.",
    'On a wedding morning or before a special celebration, every look begins with a conversation about how you want to feel.',
    'Our philosophy is simple. Enhance what makes you unique and help you feel confident in your own beauty.',
  ],
  whatsappURL: '',
  instagramURL: '',
  mapsURL: '',
  email: '',
  hours: '',
  bookingPolicies: '',
}
export const byline = 'by ' + brand.founder
export const call = 'tel:' + brand.phone
export const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Services', '/services'],
  ['Bridal Packages', '/bridal-packages'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
]
export const packageLine = 'Full bridal packages available'
export const bookingLabel = 'Book your slot now'
export const campaign = 'Every Occasion Deserves a Beautiful You'

export type BridalPackage = {
  name: string
  photo: string
  price: string
  technique: string
  looks: number
  includedServices: string[]
  hairStyling: string
  sareeDraping: string
  trialAvailability: string
  additionalServices: string[]
  travelCharges: string
  bookingConditions: string
}
export const packages: BridalPackage[] = []
export type Review = {
  name: string
  review: string
  service: string
  consentedPhoto?: string
  verifiedRating?: number
  sourceURL?: string
}
// Only insert owner-approved, authentic testimonials. Ratings are out of 5.
export const reviews: Review[] = []
export type Comparison = { label: string; before: string; after: string; consent: true }
export const comparisons: Comparison[] = []

export const categories = [
  'Bridal and Wedding Makeup',
  'Special Occasion Makeup',
  'Makeup Techniques and Finishes',
  'Specialized Makeup',
  'Hair and Styling',
]
export const filters = [
  'Bridal & Wedding',
  'Special Occasion',
  'Techniques & Finishes',
  'Specialized Makeup',
  'Hair & Styling',
]
function service(
  category: number,
  id: string,
  name: string,
  description: string,
  occasions: string,
  custom: string,
  alt: string,
  price = '',
) {
  return { category, id, name, description, occasions, custom, alt, price }
}
export const services = [
  service(
    0,
    'bridal',
    'Bridal Makeup',
    'A bridal look that brings your features, wedding attire and jewellery into harmony.',
    'Wedding ceremonies and receptions',
    'Pair a luminous base with softly defined eyes, or bring the focus to a rich bridal lip.',
    'Bride in a garnet silk saree and traditional gold jewellery',
  ),
  service(
    0,
    'muslim',
    'Muslim Bridal Makeup',
    'Thoughtful definition and colour chosen to sit beautifully alongside your bridal attire.',
    'Nikah, walima and related celebrations',
    'Choose the intensity of the eyes and lip colour around your dupatta or hijab and preferred style.',
    'Sage bridal hijab with delicate gold details and softly defined eyes',
  ),
  service(
    0,
    'christian',
    'Christian Bridal Makeup',
    'A fresh complexion and delicate definition framed by the textures of your dress or saree.',
    'Church weddings and receptions',
    'Select a satin or matte finish and a pink, nude or statement lip to suit the light.',
    'Bride in a lace veil with a delicate rose lip',
  ),
  service(
    0,
    'north-indian',
    'North Indian Bridal Makeup',
    'Layered eye colour and balanced definition complement the embroidery and jewellery of your bridal ensemble.',
    'Wedding ceremonies, pheras and receptions',
    'Build a palette around your outfit, from warm metallics to rich berry tones.',
    'Red bridal dupatta and kundan necklace framing warm-toned makeup',
  ),
  service(
    0,
    'bridesmaid',
    'Bridesmaid Makeup',
    'Coordinated makeup with room for each member of the bridal party to express her own style.',
    'Bridal parties, ceremonies and group portraits',
    'Share the wedding colours, then choose individual finishes and accents.',
    'Smiling bridesmaid in a lilac lehenga',
  ),
  service(
    0,
    'groom',
    'Groom Makeover',
    'Subtle complexion balancing and considered definition for a polished appearance in person and in photographs.',
    'Wedding festivities, engagements and portraits',
    'Discuss shine control, light coverage and how much definition feels comfortable.',
    'Groom in an ivory sherwani with a natural complexion',
  ),
  service(
    1,
    'party',
    'Party Makeup',
    'Light-catching eyes or a statement lip bring a little drama to your evening look.',
    'Birthdays, cocktail parties and festive dinners',
    'Choose a soft shimmer, a smoky eye or an accent inspired by your outfit.',
    'Evening look with side-swept waves and berry lipstick',
  ),
  service(
    1,
    'haldi',
    'Haldi Makeup',
    'A fresh, sunlit palette with gentle definition that complements bright colours and floral details.',
    'Haldi ceremonies and daytime celebrations',
    'Balance warm peaches, pinks or bronzes with your styling and preferred coverage.',
    'Golden yellow attire and floral jewellery for a Haldi celebration',
  ),
  service(
    1,
    'baby-shower',
    'Baby Shower Makeup',
    'Soft colour and gentle radiance for a day of family celebrations and portraits.',
    'Baby showers and maternity celebrations',
    'Choose the coverage, textures and colours you feel most comfortable wearing.',
    'Expectant mother in a soft pink saree and flowers',
  ),
  service(
    1,
    'classical',
    'Classical Makeup',
    'Expressive eyes, sculpted brows and deliberate colour help frame each expression on stage.',
    'Classical dance and cultural performances',
    'Share your dance form, costume, lighting and stage distance to guide the definition.',
    'Classical dancer with extended black liner and a red bindi',
  ),
  service(
    2,
    'matte',
    'Matte Makeup',
    'A velvety, low-shine finish with softly blended colour and careful placement of powder.',
    'Day events, formal gatherings and photography',
    'Choose a fully matte look or keep a touch of glow on the cheeks.',
    'Velvety complexion and a warm terracotta lip',
  ),
  service(
    2,
    'glossy',
    'Glossy Makeup',
    'Light-reflecting accents give the lips and high points of the face a fresh sheen.',
    'Evening events, receptions and creative portraits',
    'Keep gloss to the lips or pair it with luminous cheeks and a softly lit eye.',
    'Peach gloss and a luminous cheek highlight',
  ),
  service(
    2,
    'hd',
    'HD Makeup',
    'Fine layers of carefully blended makeup designed with high-definition photography in mind.',
    'Filmed ceremonies, portraits and close-up photography',
    'Plan the level of coverage and dimension around your lighting and camera setup.',
    'Close portrait showing a carefully blended bronze complexion',
  ),
  service(
    2,
    'waterproof',
    'Waterproof Makeup',
    'A considered choice of water-resistant products for occasions where moisture is a concern.',
    'Outdoor events and emotional ceremonies',
    'Discuss the setting and where you would like extra resistance. Wear varies with conditions.',
    'Fresh makeup with water droplets near the temple',
  ),
  service(
    2,
    'natural',
    'Natural Makeup',
    'Soft colours and light definition bring your own features into focus.',
    'Daytime occasions, family gatherings and portraits',
    'Start with sheer coverage and choose where to add warmth, colour or definition.',
    'Natural makeup in soft daylight against pale sage',
  ),
  service(
    2,
    'airbrush',
    'Airbrush Makeup',
    'A fine mist of complexion colour builds coverage in delicate, even layers.',
    'Bridal looks, special events and camera work',
    'Discuss your preferred finish and coverage with the artist to see if airbrush suits your look.',
    'Small airbrush applying complexion colour to a model',
  ),
  service(
    3,
    'mature',
    'Mature Skin Makeup',
    'Comfortable, considered textures highlight your features and respect your preferred coverage.',
    'Family weddings, milestones and portraits',
    'Choose how much skin texture to show through and the colours you most enjoy wearing.',
    'Elegant older woman with silver hair and a soft lip colour',
  ),
  service(
    3,
    'vitiligo',
    'Vitiligo Skin Makeup',
    'Your skin patterns and preferences guide a look centred on comfort, choice and self-expression.',
    'Weddings, celebrations and personal portraits',
    'Keep your patterns visible, explore selective coverage or discuss a more even finish. The choice is yours.',
    'Model with visible vitiligo and soft rose makeup',
  ),
  service(
    4,
    'hair',
    'Hair Styling',
    'Shape, volume and detail chosen to frame your face and complement your outfit.',
    'Wedding celebrations, parties and photo sessions',
    'Discuss texture, length, flowers, ornaments and your preferred updo or loose style.',
    'Braided updo with jasmine and gold pins',
  ),
  service(
    4,
    'saree',
    'Saree Draping',
    'Considered pleating and placement bring out the weave, border and movement of your saree.',
    'Ceremonies, receptions and festive occasions',
    'Share your fabric, preferred drape, pallu placement and comfort needs.',
    'Pleated teal silk saree with a woven gold border',
  ),
]
export type Service = (typeof services)[number]
export const findService = (id: string) => services.find((s) => s.id === id)
export const featured = ['bridal', 'party', 'hd', 'natural', 'airbrush', 'baby-shower'].map((id) =>
  findService(id)!,
)
export const occasions = ['Wedding', 'Engagement', 'Reception', 'Haldi', 'Other celebration']
export const steps = [
  ['Explore', 'Browse our makeup services, bridal options and beauty looks.'],
  ['Share your requirements', 'Tell us about your occasion, preferred style, location and event date.'],
  [
    'Discuss your look',
    'Connect with ' + brand.founder + ' to discuss suitable services, availability and pricing.',
  ],
  [
    'Confirm your booking',
    'Complete your booking directly with ' + brand.name + ' after receiving confirmation.',
  ],
]
