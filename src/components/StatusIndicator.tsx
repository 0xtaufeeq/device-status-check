interface StatusIndicatorProps {
  isOn: boolean
  isDetecting: boolean
}

export function StatusIndicator({ isOn, isDetecting }: StatusIndicatorProps) {
  if (isDetecting) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-3 h-3 bg-muted-foreground rounded-full animate-pulse" />
        <span className="text-lg text-muted-foreground">Detecting...</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <div 
        className={`w-3 h-3 rounded-full ${
          isOn 
            ? 'bg-primary animate-pulse' 
            : 'bg-destructive'
        }`}
      />
      <span 
        className={`text-lg font-medium ${
          isOn 
            ? 'text-primary' 
            : 'text-destructive'
        }`}
      >
        {isOn ? 'ON' : 'OFF'}
      </span>
    </div>
  )
}