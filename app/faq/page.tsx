import { FAQs, Invitation } from '@/components/Sections'
import { meta } from '@/content/seo'
export const metadata = meta(
  '/faq',
  'Frequently Asked Questions',
  'Get answers about booking a makeup appointment, bridal package quotations, makeup techniques, wedding dates and availability.',
)
export default function FAQ() {
  return (
    <>
      <FAQs page />
      <Invitation />
    </>
  )
}
