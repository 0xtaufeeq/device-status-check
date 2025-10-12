import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DeviceIcon } from '@/components/DeviceIcon'
import { StatusIndicator } from '@/components/StatusIndicator'
import { useDeviceDetection } from '@/hooks/use-device-detection'
import { Power } from '@phosphor-icons/react'

function App() {
  const deviceInfo = useDeviceDetection()
  
  // The clever logic: if you can see this page, your device is obviously on!
  const isDeviceOn = !deviceInfo.isDetecting

  const handlePowerOff = () => {
    window.location.href = 'https://youtu.be/dQw4w9WgXcQ?si=CWLhQ6nVzNyNC2H1'
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        {/* Main Card */}
        <Card className="p-8 text-center space-y-6 bg-card border-border">
          {/* Device Icon */}
          <div className="flex justify-center">
            <div className={`transition-all duration-500 ${deviceInfo.isDetecting ? 'scale-95 opacity-70' : 'scale-100 opacity-100'}`}>
              <DeviceIcon 
                type={deviceInfo.type} 
                className="w-16 h-16 text-muted-foreground"
              />
            </div>
          </div>

          {/* Device Name */}
          <div className="space-y-2">
            <Badge variant="secondary" className="text-xs font-medium px-3 py-1">
              {deviceInfo.name}
            </Badge>
            <h2 className="text-2xl font-semibold text-card-foreground">
              Power Status
            </h2>
          </div>

          {/* Status */}
          <div className="py-4">
            <StatusIndicator 
              isOn={isDeviceOn} 
              isDetecting={deviceInfo.isDetecting}
            />
          </div>

          {/* Power Off Button */}
          {!deviceInfo.isDetecting && (
            <div className="pt-4 border-t border-border">
              <Button 
                onClick={handlePowerOff}
                variant="destructive"
                className="w-full"
              >
                <Power className="w-4 h-4 mr-2" />
                Power Off
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

export default App