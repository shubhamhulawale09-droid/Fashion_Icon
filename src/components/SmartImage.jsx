import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/**
 * Image wrapper with a shimmer loading state and a graceful fallback,
 * so the layout never shows a broken image icon.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
}) {
  const [status, setStatus] = useState('loading')

  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {status === 'loading' && <div className="image-skeleton" aria-hidden="true" />}

      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`${imgClassName} transition-[opacity,transform] duration-700 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {status === 'error' && (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-sand to-blush/40 text-mauve">
          <div className="flex flex-col items-center gap-2 text-center">
            <ImageOff size={22} strokeWidth={1.2} />
            <span className="text-[10px] uppercase tracking-[0.2em]">Image unavailable</span>
          </div>
        </div>
      )}
    </div>
  )
}
