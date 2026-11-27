import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import PlaceholderDialog from './PlaceholderDialog'
import Lightbox from './Lightbox'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [placeholder, setPlaceholder] = useState(null)
  const [lightbox, setLightbox] = useState(null)

  const openPlaceholder = useCallback((title, description) => {
    setPlaceholder({
      title: title || 'Details coming soon',
      description:
        description ||
        'This link is a placeholder for the concept preview. The store owner can share the preferred contact details when they are ready.',
    })
  }, [])

  const closePlaceholder = useCallback(() => setPlaceholder(null), [])

  const openLightbox = useCallback((items, index = 0) => setLightbox({ items, index }), [])

  const closeLightbox = useCallback(() => setLightbox(null), [])

  const setLightboxIndex = useCallback((index) => {
    setLightbox((current) => (current ? { ...current, index } : current))
  }, [])

  const value = useMemo(
    () => ({ openPlaceholder, openLightbox }),
    [openPlaceholder, openLightbox],
  )

  return (
    <UIContext.Provider value={value}>
      {children}
      <PlaceholderDialog data={placeholder} onClose={closePlaceholder} />
      <Lightbox
        data={lightbox}
        onClose={closeLightbox}
        onIndexChange={setLightboxIndex}
      />
    </UIContext.Provider>
  )
}

export function useUI() {
  const context = useContext(UIContext)
  if (!context) throw new Error('useUI must be used inside UIProvider')
  return context
}
