import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail } from 'lucide-react'

const programLinks = [
  { label: 'Basic Obedience', path: '/programs#obedience' },
  { label: 'Board & Train', path: '/programs#board-train' },
  { label: 'Puppy Kindergarten', path: '/programs#puppy' },
  { label: 'Advanced Off-Leash', path: '/programs#advanced' },
  { label: 'Behavioral Modification', path: '/programs#behavioral' },
  { label: 'Private Lessons', path: '/programs#private' },
]

const siteLinks = [
  { label: 'Home', path: '/' },
  { label: 'Programs', path: '/programs' },
  { label: 'About', path: '/about' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

const legalLinks = [
  { label: 'Privacy & Terms', path: '/legal' },
]

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-cream/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <p className="font-display text-2xl font-semibold text-cream mb-3">
              I-35 Kennel
            </p>
            <p className="text-sm text-cream/60 leading-relaxed italic font-display">
              Train the dog. Trust the process. Enjoy the walk.
            </p>
          </div>

          {/* Programs */}
          <div>
            <p className="text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Programs
            </p>
            <ul className="space-y-2">
              {programLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-cream/60 hover:text-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pages */}
          <div>
            <p className="text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Pages
            </p>
            <ul className="space-y-2">
              {siteLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-cream/60 hover:text-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-cream/60 hover:text-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-cream uppercase tracking-wider mb-4">
              Contact
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 text-cream/40 flex-shrink-0" />
                <a href="tel:+12543393426" className="text-sm text-cream/60 hover:text-cream transition-colors">
                  (254) 339-3426
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 text-cream/40 flex-shrink-0" />
                <span className="text-sm text-cream/60">
                  14886 S I 35 Frontage Rd<br />Lorena, TX 76655
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 text-cream/40 flex-shrink-0" />
                <a href="mailto:info@i35kennel.com" className="text-sm text-cream/60 hover:text-cream transition-colors">
                  info@i35kennel.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} I 35 Kennel and Dog Training LLC. All rights reserved.
          </p>
          <a
            href="https://maps.google.com/?cid=2930512071957493596"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-cream/40 hover:text-cream/60 transition-colors"
          >
            4.7 stars from 20 Google reviews
          </a>
        </div>
      </div>
    </footer>
  )
}
