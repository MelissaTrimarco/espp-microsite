import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

type EnrollButtonProps = {
  size?: 'sm' | 'default' | 'lg'
  className?: string
  label?: string
}

export function EnrollButton({
  size = 'default',
  className,
  label = 'Enroll now',
}: EnrollButtonProps) {
  return (
    <Link
      href="/enroll"
      className={cn(
        buttonVariants({ size }),
        'bg-orange text-orange-foreground hover:bg-orange/90 font-semibold',
        size === 'lg' && 'h-11 px-6 text-base',
        className,
      )}
    >
      {label}
      <ArrowRight data-icon="inline-end" aria-hidden="true" />
    </Link>
  )
}
