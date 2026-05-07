import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="pt-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-display text-8xl font-bold text-forest/20 mb-4">404</p>
        <h1 className="font-display text-3xl font-semibold text-forest-dark mb-4">
          Page not found
        </h1>
        <p className="text-forest-dark/70 mb-8">
          The page you are looking for does not exist or has been moved. Head back
          home and start fresh.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-forest text-cream px-6 py-3 font-semibold rounded hover:bg-forest-light transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </main>
  )
}
