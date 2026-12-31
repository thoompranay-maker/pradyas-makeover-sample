import { Collection, BridalOptions, FAQs } from '@/components/Sections'
import Planner from '@/components/Planner'
import { meta } from '@/content/seo'
export const metadata = meta(
  '/bridal-packages',
  'Bridal Makeup Packages',
  'Plan your bridal look and request a personalized quotation for Muslim Bridal Makeup, Christian Bridal Makeup, North Indian Bridal Makeup and more.',
)
export default function Bridal() {
  return (
    <>
      <Collection page />
      <BridalOptions />
      <Planner />
      <FAQs />
    </>
  )
}
