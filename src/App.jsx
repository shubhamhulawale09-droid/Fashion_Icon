import { useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Header from './components/Header'
import Footer from './components/Footer'
import ConceptNotice from './components/ConceptNotice'
import Marquee from './components/Marquee'
import { UIProvider } from './components/UIContext'
import Hero from './sections/Hero'
import NewArrivals from './sections/NewArrivals'
import Collections from './sections/Collections'
import BrandStory from './sections/BrandStory'
import Gallery from './sections/Gallery'
import WhyExplore from './sections/WhyExplore'
import VisitUs from './sections/VisitUs'
import CollectionDetail from './pages/CollectionDetail'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    return undefined
  }, [pathname, hash])

  return null
}

function Home() {
  return (
    <main id="main-content" className="-mt-[76px] lg:-mt-[88px]">
      <Hero />
      <Marquee />
      <NewArrivals />
      <Collections />
      <BrandStory />
      <Gallery />
      <WhyExplore />
      <VisitUs />
    </main>
  )
}

function NotFound() {
  return (
    <main id="main-content" className="shell grid min-h-[65vh] place-items-center py-28 text-center">
      <div>
        <p className="eyebrow mb-5">Page not found</p>
        <h1 className="display-title">This page has <span className="italic text-blush-deep">moved on.</span></h1>
        <p className="mt-5 text-sm text-mauve">Let's take you back to the collection.</p>
        <Link to="/" className="btn-dark mt-9">
          <ArrowLeft size={15} strokeWidth={1.5} />
          Back to home
        </Link>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <UIProvider>
        <ScrollManager />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-xs focus:text-ivory"
        >
          Skip to content
        </a>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection/:slug" element={<CollectionDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <ConceptNotice />
      </UIProvider>
    </BrowserRouter>
  )
}
