import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/about/founding-partner')({
  beforeLoad: () => {
    throw redirect({ to: '/about/company-profile' })
  },
})
