import { meta } from '@/content/seo'
import Gallery from '@/components/Gallery'
import { Invitation } from '@/components/Sections'
export const metadata = meta(
  '/gallery',
  'Makeup Gallery',
  'Explore editorial bridal beauty inspiration, soft natural tones, detailed eye makeup, hairstyles and party looks to discuss with the artist.',
)
export default function Page() {
  return (
    <>
      <Gallery />
      <Invitation />
    </>
  )
}
