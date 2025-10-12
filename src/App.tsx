import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DeviceIcon } from '@/components/DeviceIcon'
import { StatusIndicator } from '@/components/StatusIndicator'
import { useDeviceDetection } from '@/hooks/use-device-detection'

function App() {
  const deviceInfo = useDeviceDetection()
  
  // The clever logic: if you can see this page, your device is obviously on!
  const isDeviceOn = !deviceInfo.isDetecting

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 tracking-tight">
            Device Status
          </h1>
          <p className="text-muted-foreground text-sm tracking-wide">
            ADVANCED DETECTION SYSTEM
          </p>
        </div>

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

          {/* Explanation */}
          {!deviceInfo.isDetecting && (
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {isDeviceOn 
                  ? "Obviously your device is on — you're reading this!" 
                  : "Hmm, this shouldn't be possible..."
                }
              </p>
            </div>
          )}
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-muted-foreground tracking-wider">
            POWERED BY ADVANCED LOGIC™
          </p>
        </div>
      </div>
    </div>
  )
}

export default App