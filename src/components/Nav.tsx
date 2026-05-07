import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Programs', path: '/programs' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20"
      >
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-xl md:text-2xl font-semibold text-forest-dark tracking-tight">
            I-35 Kennel
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors duration-200 hover:text-forest ${
                location.pathname === link.path
                  ? 'text-forest border-b-2 border-forest pb-0.5'
                  : 'text-forest-dark/70'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+12543393426"
            className="inline-flex items-center gap-2 bg-forest text-cream px-5 py-2.5 text-sm font-semibold rounded hover:bg-forest-light transition-colors duration-200"
          >
            <Phone size={16} />
            (254) 339-3426
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-forest-dark"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-sand">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium py-2 transition-colors ${
                  location.pathname === link.path
                    ? 'text-forest'
                    : 'text-forest-dark/70'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+12543393426"
              className="inline-flex items-center justify-center gap-2 bg-forest text-cream px-5 py-3 text-base font-semibold rounded mt-2"
            >
              <Phone size={18} />
              (254) 339-3426
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
