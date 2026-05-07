import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Legal() {
  return (
    <main id="main" tabIndex={-1} className="pt-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-forest text-sm font-medium mb-8 hover:gap-3 transition-all"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        <h1 className="font-display text-3xl font-semibold text-forest-dark mb-8">
          Privacy & Terms
        </h1>

        <div className="prose prose-sm max-w-none text-forest-dark/80 space-y-8">
          <section>
            <h2 className="font-display text-xl font-semibold text-forest-dark">Privacy Policy</h2>
            <p>
              I 35 Kennel and Dog Training LLC ("we," "us," "our") operates this website.
              This page informs you of our policies regarding the collection, use, and
              disclosure of personal information.
            </p>
            <p>
              <strong>Information we collect:</strong> When you use our contact form, we
              collect your name, email address, phone number, and any details you provide
              about your dog and training needs. We use this information solely to respond
              to your inquiry and provide training services.
            </p>
            <p>
              <strong>Cookies:</strong> This site uses cookies for analytics (Google
              Analytics 4) and to remember your cookie consent preference. You may decline
              non-essential cookies via the banner displayed on your first visit.
            </p>
            <p>
              <strong>Third-party services:</strong> We use Google Analytics to understand
              how visitors use this site. Google Analytics uses cookies to collect anonymous
              usage data. You can opt out by declining cookies or using a browser extension.
            </p>
            <p>
              <strong>Data retention:</strong> Contact form submissions are retained for
              the duration of our business relationship plus 12 months. You may request
              deletion of your data at any time by contacting us.
            </p>
            <p>
              <strong>Contact:</strong> For privacy-related questions, contact us at
              (254) 339-3426 or info@i35kennel.com.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-forest-dark">Terms of Service</h2>
            <p>
              By accessing this website, you agree to these terms. This site is provided
              for informational purposes about our dog training and kennel services.
            </p>
            <p>
              <strong>Accuracy:</strong> We make reasonable efforts to ensure the
              information on this site is current and accurate. Training programs, pricing,
              and availability may change without notice. Contact us directly for the most
              current information.
            </p>
            <p>
              <strong>Liability:</strong> Training outcomes vary by dog and owner
              commitment. We do not guarantee specific behavioral results. Our programs
              use established, evidence-based training methods.
            </p>
            <p>
              <strong>Intellectual property:</strong> All content on this site, including
              text, images, and design, is the property of I 35 Kennel and Dog Training LLC
              unless otherwise noted. Photos may be sourced from Unsplash under their
              license terms.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-sand">
          <p className="text-xs text-forest-dark/40">
            Last updated: May 2026
          </p>
        </div>
      </div>
    </main>
  )
}
