import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const CONSENT_KEY = 'twh-consent'

export default function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY)
    if (!consent) {
      setShow(true)
    }
  }, [])

  function accept() {
    localStorage.setItem(CONSENT_KEY, 'accepted')
    setShow(false)
  }

  function decline() {
    localStorage.setItem(CONSENT_KEY, 'necessary-only')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-forest-dark text-cream p-4 md:p-6 shadow-2xl">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-sm text-cream/80 flex-1">
          We use cookies to improve your experience. See our{' '}
          <Link to="/legal" className="underline hover:text-cream">
            Privacy & Terms
          </Link>{' '}
          for details.
        </p>
        <div className="flex gap-3">
          <button
            onClick={decline}
            className="text-sm px-4 py-2 border border-cream/30 rounded text-cream/70 hover:text-cream hover:border-cream/50 transition-colors"
          >
            Necessary only
          </button>
          <button
            onClick={accept}
            className="text-sm px-4 py-2 bg-cream text-forest-dark font-semibold rounded hover:bg-cream-dark transition-colors"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
