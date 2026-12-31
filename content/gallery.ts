export type Look = {
  img: string
  caption: string
  service: string
  tags: string[]
  consentedClient?: boolean
}
export const looks: Look[] = [
  {
    img: 'silk',
    caption: 'Gold silk, soft definition and a jasmine braid',
    service: 'bridal',
    tags: ['Bridal'],
  },
  { img: 'eye', caption: 'Bronze shimmer and a fine wing', service: 'hd', tags: ['HD', 'Bridal'] },
  {
    img: 'daylight',
    caption: 'Barely there colour in daylight',
    service: 'natural',
    tags: ['Natural'],
  },
  { img: 'evening', caption: 'Smoky eyes by evening light', service: 'party', tags: ['Party'] },
  { img: 'lip', caption: 'A precise rose lip', service: 'hd', tags: ['HD', 'Party'] },
  { img: 'flowers', caption: 'Sunlit cheeks and marigold yellow', service: 'haldi', tags: ['Haldi'] },
  {
    img: 'braid',
    caption: 'Jasmine woven through a bridal braid',
    service: 'hair',
    tags: ['Hair Styling', 'Bridal'],
  },
  { img: 'mist', caption: 'A fine veil of complexion colour', service: 'airbrush', tags: ['Airbrush'] },
  { img: 'blossom', caption: 'Petals and soft pastels', service: 'baby-shower', tags: ['Baby Shower'] },
  { img: 'brush', caption: 'A soft touch of blush', service: 'bridal', tags: ['Bridal', 'Natural'] },
]
export const tags = [
  'All Looks',
  'Bridal',
  'Party',
  'Natural',
  'HD',
  'Airbrush',
  'Haldi',
  'Baby Shower',
  'Hair Styling',
]
