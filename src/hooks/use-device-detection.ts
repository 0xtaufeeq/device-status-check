import { useState, useEffect } from 'react'

export type DeviceType = 'desktop' | 'tablet' | 'mobile'

export interface DeviceInfo {
  type: DeviceType
  name: string
  isDetecting: boolean
}

export function useDeviceDetection(): DeviceInfo {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    type: 'desktop',
    name: 'Computer',
    isDetecting: true
  })

  useEffect(() => {
    const detectDevice = () => {
      const userAgent = navigator.userAgent.toLowerCase()
      const screenWidth = window.innerWidth

      let type: DeviceType = 'desktop'
      let name = 'Computer'

      // Mobile device detection
      if (/iphone|ipod/.test(userAgent)) {
        type = 'mobile'
        name = 'iPhone'
      } else if (/android.*mobile/.test(userAgent)) {
        type = 'mobile'  
        name = 'Android Phone'
      } else if (/ipad/.test(userAgent) || (userAgent.includes('mac') && 'ontouchend' in document)) {
        type = 'tablet'
        name = 'iPad'
      } else if (/android/.test(userAgent)) {
        type = 'tablet'
        name = 'Android Tablet'
      } else if (screenWidth <= 768) {
        type = 'mobile'
        name = 'Mobile Device'
      } else if (screenWidth <= 1024) {
        type = 'tablet'
        name = 'Tablet'
      } else {
        type = 'desktop'
        if (/mac/.test(userAgent)) {
          name = 'Mac'
        } else if (/win/.test(userAgent)) {
          name = 'PC'
        } else if (/linux/.test(userAgent)) {
          name = 'Linux Computer'
        } else {
          name = 'Computer'
        }
      }

      // Simulate detection delay for better UX
      setTimeout(() => {
        setDeviceInfo({
          type,
          name,
          isDetecting: false
        })
      }, 1200)
    }

    detectDevice()

    const handleResize = () => {
      setDeviceInfo(prev => ({ ...prev, isDetecting: true }))
      detectDevice()
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return deviceInfo
}