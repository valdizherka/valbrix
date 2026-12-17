import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CookieBanner from './CookieBanner'
import usePageMeta from '../seo/usePageMeta'
import { trackPixel } from '../seo/consent'

export default function Layout() {
  const { pathname } = useLocation()
  usePageMeta(pathname.replace(/\/+$/, '') || '/')

  // Meta Pixel PageView on page changes inside the site (the first page view
  // is sent when the Pixel loads). Does nothing without consent.
  const firstPath = useRef(true)
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false
      return
    }
    trackPixel('PageView')
  }, [pathname])

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  )
}
