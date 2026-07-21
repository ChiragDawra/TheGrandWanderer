interface CornerDecoProps {
  position: 'tl' | 'tr' | 'bl' | 'br'
  color?: string
}

export default function CornerDeco({ position, color = 'rgba(196,154,28,0.4)' }: CornerDecoProps) {
  const style: React.CSSProperties = {
    position: 'absolute', width: 40, height: 40, zIndex: 1,
    ...(position === 'tl' ? { top: 20, left: 20 }    : {}),
    ...(position === 'tr' ? { top: 20, right: 20 }   : {}),
    ...(position === 'bl' ? { bottom: 20, left: 20 } : {}),
    ...(position === 'br' ? { bottom: 20, right: 20 }: {}),
  }
  const b = `1px solid ${color}`
  return (
    <div style={style}>
      <div style={{
        width: '100%', height: '100%',
        borderTop:    position.startsWith('t') ? b : 'none',
        borderBottom: position.startsWith('b') ? b : 'none',
        borderLeft:   position.endsWith('l')   ? b : 'none',
        borderRight:  position.endsWith('r')   ? b : 'none',
      }} />
    </div>
  )
}
