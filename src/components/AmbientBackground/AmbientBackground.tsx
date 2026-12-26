import React, { useMemo } from 'react'

/*
 * AmbienceMap: each row/section maps to a color that softly bleeds
 * into a fixed-position blurred background layer.
 *
 * We track which section the user is scrolled to via IntersectionObserver,
 * then lerp the RGB values for a smooth, cinematic transition.
 *
 * Colors are intentionally muted — we're going for "premium dark room
 * with a subtle neon sign bleeding through the window," not a rave.
 */

const AMBIENT_COLORS = {
  trending:    { r: 30,  g: 40,  b: 80  },  // cool steel-blue
  series:      { r: 50,  g: 25,  b: 60  },  // mauve
  netflix:     { r: 80,  g: 15,  b: 20  },  // deep crimson
  topRated:    { r: 20,  g: 60,  b: 50  },  // teal
  popular:     { r: 60,  g: 35,  b: 15  },  // warm amber
  default:     { r: 15,  g: 15,  b: 25  },  // neutral dark
}

type AmbientKey = keyof typeof AMBIENT_COLORS

interface AmbientBackgroundProps {
  /** IntersectionObserver-based section key */
  activeSection?: string
}

const AmbientBackground: React.FC<AmbientBackgroundProps> = ({ activeSection = 'default' }) => {
  const color = Object.prototype.hasOwnProperty.call(AMBIENT_COLORS, activeSection)
    ? AMBIENT_COLORS[activeSection as AmbientKey]
    : AMBIENT_COLORS.default

  // Build RGB strings once
  const { blob1, blob2 } = useMemo(() => ({
    blob1: `radial-gradient(circle at 20% 30%, rgba(${color.r}, ${color.g}, ${color.b}, 0.08) 0%, transparent 60%)`,
    blob2: `radial-gradient(circle at 80% 70%, rgba(${color.r + 20}, ${color.g + 10}, ${color.b + 10}, 0.05) 0%, transparent 50%)`,
  }), [color.r, color.g, color.b])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        transition: 'background 0.8s ease',
        background: `#000, ${blob1}, ${blob2}`,
        filter: 'blur(80px)',
        opacity: 0.6,
        willChange: 'background',
      }}
    />
  )
}

export default AmbientBackground
