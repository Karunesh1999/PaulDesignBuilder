import React, { useState } from 'react'
import { FALLBACK_IMAGE } from '../../data/images'

interface AppImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string
  alt: string
  eager?: boolean
}

export const AppImage: React.FC<AppImageProps> = ({
  src,
  alt,
  eager = false,
  className = '',
  ...rest
}) => {
  const [imgSrc, setImgSrc] = useState(src)

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE)
        }
      }}
      className={`object-cover ${className}`}
      {...rest}
    />
  )
}
