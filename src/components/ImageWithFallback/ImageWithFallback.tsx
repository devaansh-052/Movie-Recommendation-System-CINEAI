import React, { useState } from 'react'
import styles from './ImageWithFallback.module.css'

interface ImageWithFallbackProps {
  src?: string
  alt: string
  className?: string
  fallbackClassName?: string
  fallbackLabel?: string
  loading?: 'eager' | 'lazy'
}

/**
 * Keeps missing TMDB images from leaving a broken-image icon in the UI.
 * The caller supplies the layout class so it can be used for posters, cast,
 * and wide backdrops without duplicating error state in every component.
 */
export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className,
  fallbackClassName,
  fallbackLabel,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div
        className={`${styles.fallback} ${fallbackClassName || className || ''}`}
        role="img"
        aria-label={alt}
      >
        <span>{fallbackLabel || alt}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      onError={() => setFailed(true)}
    />
  )
}

export default ImageWithFallback
