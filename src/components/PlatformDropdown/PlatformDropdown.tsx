import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

export interface Platform {
  id: string
  name: string
  color: string
  bgColor: string
}

const PLATFORMS: Platform[] = [
  { id: 'netflix',    name: 'Netflix',    color: '#E50914', bgColor: 'rgba(229,9,20,0.12)' },
  { id: 'hulu',       name: 'Hulu',       color: '#1CE783', bgColor: 'rgba(28,231,131,0.12)' },
  { id: 'disney',     name: 'Disney+',    color: '#113CCF', bgColor: 'rgba(17,60,207,0.12)' },
  { id: 'prime',      name: 'Prime Video',color: '#00A8E1', bgColor: 'rgba(0,168,225,0.12)' },
  { id: 'max',        name: 'Max',        color: '#002BDC', bgColor: 'rgba(0,43,220,0.12)' },
  { id: 'apple',      name: 'Apple TV+',  color: '#fff',    bgColor: 'rgba(255,255,255,0.08)' },
]

interface PlatformDropdownProps {
  selected: Platform
  onSelect: (platform: Platform) => void
}

const PlatformDropdown: React.FC<PlatformDropdownProps> = ({ selected, onSelect }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setOpen(!open)}
        style={btnStyle}
        onMouseEnter={e => { (e.target as HTMLElement).style.opacity = '1' }}
        onMouseLeave={e => { (e.target as HTMLElement).style.opacity = '0.7' }}
      >
        <span style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: selected.color,
          display: 'inline-block',
          marginRight: 6,
          flexShrink: 0,
        }} />
        {selected.name}
        <ChevronDown size={14} style={{
          marginLeft: 4,
          transition: 'transform 0.2s ease',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
        }} />
      </button>

      {open && (
        <div style={dropdownStyle}>
          {PLATFORMS.map(p => (
            <button
              key={p.id}
              onClick={() => { onSelect(p); setOpen(false) }}
              style={{
                ...itemStyle,
                background: selected.id === p.id ? p.bgColor : 'transparent',
                color: selected.id === p.id ? p.color : '#b3b3b3',
              }}
              onMouseEnter={e => { (e.target as HTMLElement).style.background = p.bgColor }}
              onMouseLeave={e => { (e.target as HTMLElement).style.background = selected.id === p.id ? p.bgColor : 'transparent' }}
            >
              <span style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: p.color,
                display: 'inline-block',
                marginRight: 8,
                flexShrink: 0,
              }} />
              {p.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

const btnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 9999,
  padding: '6px 14px',
  fontSize: 13,
  fontWeight: 600,
  color: '#fff',
  cursor: 'pointer',
  opacity: 0.7,
  transition: 'opacity 0.2s, background 0.2s',
  whiteSpace: 'nowrap',
}

const dropdownStyle: React.CSSProperties = {
  position: 'absolute',
  top: 'calc(100% + 6px)',
  left: 0,
  zIndex: 100,
  background: 'rgba(15,15,25,0.96)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 14,
  padding: 6,
  minWidth: 170,
  boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
  animation: 'platformFadeIn 0.15s ease',
}

const itemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  padding: '8px 14px',
  border: 'none',
  borderRadius: 10,
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'background 0.15s',
  textAlign: 'left',
}

export { PLATFORMS }
export default PlatformDropdown
