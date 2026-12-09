import { permanentRedirect } from 'next/navigation'

export const metadata = { title: 'Ongoing, upcoming, completed | SYSTEM SELF' }

export default function DescriptionsPage() {
  permanentRedirect('/experiments/completed')
}
