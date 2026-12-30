import { useEffect, useState, type ReactNode } from 'react'

/** Viewport iPhone 393×852 (taille des frames Figma).
 *  Sur ordinateur : centré et mis à l'échelle. Sur téléphone : plein écran. */
export default function Phone({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1)
  const [mobile, setMobile] = useState(false)
  useEffect(() => {
    const fit = () => {
      const m = innerWidth <= 600
      setMobile(m)
      setScale(m ? innerWidth / 393 : Math.min(1, (innerHeight - 48) / 852))
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])
  return (
    <div style={{ width: 393 * scale, height: 852 * scale, flex: 'none' }}>
      <div
        data-phone
        style={{
          width: 393, height: 852, transform: `scale(${scale})`, transformOrigin: 'top left',
          position: 'relative', overflow: 'hidden', background: '#fff',
          borderRadius: mobile ? 0 : 44,
          boxShadow: mobile ? 'none' : '0 0 0 10px #050408, 0 16px 40px rgba(20,21,43,.18)',
        }}
      >
        {children}
      </div>
    </div>
  )
}
