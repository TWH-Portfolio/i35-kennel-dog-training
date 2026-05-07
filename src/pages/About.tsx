import { Link } from 'react-router-dom'
import { Phone, ArrowRight, MapPin } from 'lucide-react'

export default function About() {
  return (
    <main id="main" tabIndex={-1} className="pt-20 md:pt-24">
      {/* Header */}
      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-forest uppercase tracking-widest mb-3">
            About Us
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest-dark mb-4">
            The kennel that answers the phone.
          </h1>
          <p className="text-forest-dark/70 max-w-2xl">
            14 acres along the I-35 frontage road in Lorena, TX. Training dogs and
            teaching owners since we opened our gates.
          </p>
        </div>
      </section>

      {/* Facility Photo + Story */}
      <section className="bg-cream-dark py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="aspect-[4/3] rounded overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&q=80"
                alt="I-35 Kennel outdoor training grounds in Lorena, Texas"
                className="w-full h-full object-cover"
                width={800}
                height={600}
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-forest-dark mb-6">
                Where we train
              </h2>
              <div className="space-y-4 text-forest-dark/70 leading-relaxed">
                <p>
                  Our property sits on 14 acres of open fields, shaded trails, and
                  structured training areas along the I-35 frontage road in Lorena.
                  South of Waco, north of Temple. Close enough to town for
                  convenience, far enough out for zero distractions during early
                  training phases.
                </p>
                <p>
                  The kennel facility includes climate-controlled indoor runs,
                  covered outdoor yards for supervised playtime, and separate
                  areas for dogs in behavioral programs. Board and train dogs
                  get daily structured training sessions, socialization blocks,
                  and individual quiet time.
                </p>
                <p>
                  We maintain clean kennels, fresh water on rotation, and a
                  vet on call for emergencies. You are welcome to tour the
                  facility before enrolling your dog.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trainer Voice */}
      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="md:order-2">
              <div className="aspect-[4/3] rounded overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&q=80"
                  alt="Dog portrait at I-35 Kennel training facility"
                  className="w-full h-full object-cover"
                  width={800}
                  height={600}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="md:order-1">
              <h2 className="font-display text-3xl font-semibold text-forest-dark mb-6">
                How we train
              </h2>
              <div className="space-y-4 text-forest-dark/70 leading-relaxed">
                <p>
                  I started training dogs because I saw too many owners getting
                  frustrated with methods that did not work for their specific dog.
                  Every dog is different. A high-drive German Shepherd does not
                  respond the same way as a soft-tempered Lab, and the training plan
                  should reflect that.
                </p>
                <p>
                  We use marker-based training and positive reinforcement as the
                  foundation. The dog learns that specific behaviors earn specific
                  rewards, and we build from there. For behavioral cases, we layer in
                  desensitization and counter-conditioning. Nothing harsh. Nothing that
                  damages the relationship between you and your dog.
                </p>
                <p>
                  The part I care about most is the handler transfer. A trained dog
                  is only as good as the person holding the leash. Every program
                  includes time with you in the training yard, learning the same
                  cues, the same timing, and the same expectations your dog learned
                  during their stay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-forest-dark py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold text-cream mb-10 text-center">
            What we stand on
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="text-center">
              <p className="font-display text-xl font-semibold text-cream mb-3">
                Real-world results
              </p>
              <p className="text-sm text-cream/60 leading-relaxed">
                Every dog graduates by demonstrating their skills outside the
                training yard. We proof at local parks, on trails, and in town.
                If it does not work in the real world, we keep working.
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl font-semibold text-cream mb-3">
                Transparent process
              </p>
              <p className="text-sm text-cream/60 leading-relaxed">
                You get video updates during board and train programs. You are welcome
                to visit the facility anytime. We explain exactly what we are doing and
                why, at every stage.
              </p>
            </div>
            <div className="text-center">
              <p className="font-display text-xl font-semibold text-cream mb-3">
                Follow-through
              </p>
              <p className="text-sm text-cream/60 leading-relaxed">
                Training does not end at graduation. We check in after you take your
                dog home. If something is not sticking, call us. We will work through
                it together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="font-display text-3xl font-semibold text-forest-dark mb-4">
                Find us
              </h2>
              <div className="flex items-start gap-3 mb-6">
                <MapPin size={20} className="text-forest flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-forest-dark">14886 S I 35 Frontage Rd</p>
                  <p className="text-forest-dark/70">Lorena, TX 76655</p>
                </div>
              </div>
              <p className="text-forest-dark/70 leading-relaxed mb-6">
                Located along the I-35 frontage road, south of Waco and north
                of Temple. Easy access from both directions. Look for the kennel
                sign on the east side of the frontage road.
              </p>
              <p className="text-sm text-forest-dark/50">
                Serving Lorena, Waco, Hewitt, Woodway, McGregor, Temple, and
                surrounding McLennan County communities.
              </p>
            </div>
            <div className="aspect-video rounded overflow-hidden">
              <iframe
                title="I 35 Kennel and Dog Training location map"
                src="https://maps.google.com/maps?q=14886+S+I+35+Frontage+Rd+Lorena+TX+76655&output=embed&z=14"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream-dark py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-semibold text-forest-dark mb-4">
            Tour the facility
          </h2>
          <p className="text-forest-dark/70 mb-8">
            See the training areas, meet the team, and ask any questions before
            you decide. Call to schedule a visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+12543393426"
              className="inline-flex items-center justify-center gap-2 bg-forest text-cream px-8 py-3.5 font-semibold rounded hover:bg-forest-light transition-colors"
            >
              <Phone size={18} />
              Call (254) 339-3426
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
