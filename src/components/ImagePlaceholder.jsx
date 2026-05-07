import { Camera } from 'lucide-react'

export default function ImagePlaceholder({
  src,
  alt = '',
  width = '100%',
  height,
  aspectRatio = '4/3',
  label = 'Photo coming soon',
  gradient = 'linear-gradient(135deg, #0d1a4a 0%, #1a237e 50%, #1565c0 100%)',
  borderRadius = 16,
  style = {},
  imgStyle = {},
}) {
  const containerStyle = {
    width,
    height,
    aspectRatio: height ? undefined : aspectRatio,
    borderRadius,
    overflow: 'hidden',
    position: 'relative',
    flexShrink: 0,
    ...style,
  }

  if (src) {
    return (
      <div style={containerStyle}>
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            ...imgStyle,
          }}
        />
      </div>
    )
  }

  return (
    <div style={{ ...containerStyle, background: gradient }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.04) 1px, transparent 0)',
        backgroundSize: '28px 28px',
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        color: 'rgba(255,255,255,0.45)',
      }}>
        <div style={{
          width: 52,
          height: 52,
          borderRadius: 12,
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Camera size={22} color="rgba(255,255,255,0.5)" />
        </div>
        <span style={{
          fontSize: '0.75rem',
          fontFamily: 'Poppins, sans-serif',
          fontWeight: 500,
          color: 'rgba(255,255,255,0.4)',
          letterSpacing: '0.5px',
        }}>{label}</span>
      </div>
    </div>
  )
}
