import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)
  const location = useLocation()

  const isContactPage = location.pathname === '/contact'

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible || isContactPage) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-forest text-cream p-3 flex items-center justify-center gap-3 shadow-lg">
      <Phone size={18} />
      <a href="tel:+12543393426" className="font-semibold text-sm">
        Call (254) 339-3426
      </a>
    </div>
  )
}
