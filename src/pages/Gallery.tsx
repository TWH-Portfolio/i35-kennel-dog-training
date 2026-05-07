import { Link } from 'react-router-dom'
import { Phone, ArrowRight } from 'lucide-react'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&q=80',
    alt: 'Dog graduating from obedience program',
    caption: 'Obedience graduate, March 2026',
  },
  {
    src: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=600&q=80',
    alt: 'Dog running through outdoor training field',
    caption: 'Off-leash recall practice',
  },
  {
    src: 'https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=600&q=80',
    alt: 'Dog portrait after training session',
    caption: 'Post-session cool down',
  },
  {
    src: 'https://images.unsplash.com/photo-1601758003122-53c40e686a19?w=600&q=80',
    alt: 'Dog in structured training environment',
    caption: 'Board & Train, Week 2',
  },
  {
    src: 'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&q=80',
    alt: 'Group of dogs during supervised playtime',
    caption: 'Supervised socialization yard',
  },
  {
    src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
    alt: 'Dog outdoors on training grounds',
    caption: 'Morning training session',
  },
  {
    src: 'https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=600&q=80',
    alt: 'Dog portrait at the kennel',
    caption: 'Puppy kindergarten graduate',
  },
  {
    src: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=600&q=80',
    alt: 'Dog looking at camera with attentive expression',
    caption: 'Focus and engagement drill',
  },
  {
    src: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?w=600&q=80',
    alt: 'Dog in natural outdoor setting',
    caption: 'Trail proofing session, Bosque River',
  },
  {
    src: 'https://images.unsplash.com/photo-1601758177266-bc599de87707?w=600&q=80',
    alt: 'Dog training in outdoor field',
    caption: 'Advanced recall, open-field distance work',
  },
]

export default function Gallery() {
  return (
    <main id="main" tabIndex={-1} className="pt-20 md:pt-24">
      {/* Header */}
      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-forest uppercase tracking-widest mb-3">
            Gallery
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest-dark mb-4">
            Before the leash. After the training.
          </h1>
          <p className="text-forest-dark/70 max-w-2xl">
            Training sessions, facility tours, graduation days, and the dogs
            who made it through. Every photo is from our property or our training
            outings around McLennan County.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-cream-dark py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {photos.map((photo, idx) => (
              <figure
                key={idx}
                className="group relative rounded overflow-hidden bg-cream"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                    width={600}
                    height={450}
                    loading="lazy"
                  />
                </div>
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-forest-dark/80 to-transparent p-4 pt-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm text-cream font-medium">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-semibold text-forest-dark mb-4">
            See the facility in person
          </h2>
          <p className="text-forest-dark/70 mb-8">
            Photos show the work. A visit shows the environment. Schedule a
            tour and meet the team before you decide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+12543393426"
              className="inline-flex items-center justify-center gap-2 bg-forest text-cream px-8 py-3.5 font-semibold rounded hover:bg-forest-light transition-colors"
            >
              <Phone size={18} />
              Schedule a Tour
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-forest text-forest px-8 py-3.5 font-semibold rounded hover:bg-forest hover:text-cream transition-colors"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
