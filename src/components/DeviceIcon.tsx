import { Monitor, DeviceMobile, DeviceTablet } from '@phosphor-icons/react'
import { DeviceType } from '@/hooks/use-device-detection'

interface DeviceIconProps {
  type: DeviceType
  className?: string
}

export function DeviceIcon({ type, className = "w-8 h-8" }: DeviceIconProps) {
  switch (type) {
    case 'mobile':
      return <DeviceMobile className={className} weight="duotone" />
    case 'tablet':
      return <DeviceTablet className={className} weight="duotone" />
    case 'desktop':
    default:
      return <Monitor className={className} weight="duotone" />
  }
}