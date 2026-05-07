import { Link } from 'react-router-dom'
import { Phone, ArrowRight, Star, Clock, Users, Award } from 'lucide-react'

const programs = [
  {
    name: 'Board & Train',
    desc: 'Your dog stays with us for 2 to 4 weeks of intensive daily training. They come home with solid obedience, better manners, and real-world recall.',
    ideal: 'Busy families, first-time owners, dogs needing a reset',
    img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80',
    alt: 'Dog in board and train program',
  },
  {
    name: 'Basic Obedience',
    desc: 'Sit, down, stay, come, leash manners. The foundation every dog needs and every owner deserves. Six-week group format or private sessions.',
    ideal: 'New dog owners, adolescent dogs, dogs pulling on leash',
    img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&q=80',
    alt: 'Dogs learning basic obedience commands',
  },
  {
    name: 'Puppy Kindergarten',
    desc: 'Socialization, bite inhibition, crate training, and the first 15 commands. Start early and your puppy skips the problem behaviors entirely.',
    ideal: 'Puppies 8 weeks to 5 months',
    img: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=600&q=80',
    alt: 'Puppy in early training session',
  },
]

const processSteps = [
  { num: '01', title: 'Evaluate', desc: 'Free temperament assessment at our facility. We watch how your dog moves, responds, and self-regulates.' },
  { num: '02', title: 'Plan', desc: 'Custom training plan matched to your dog\'s breed, age, and the specific behaviors you want changed.' },
  { num: '03', title: 'Train', desc: 'Structured sessions using marker training and positive reinforcement. We train the dog and teach the handler.' },
  { num: '04', title: 'Graduate', desc: 'Your dog demonstrates every skill in a real-world environment before we call it done. You leave confident.' },
]

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'Our German Shepherd was leash-reactive and lunging at every dog on the trail. After 3 weeks of board and train, he walks past other dogs without a flinch. The recall alone was worth it.',
    date: 'March 2026',
    dog: 'Rex, German Shepherd',
  },
  {
    name: 'David T.',
    text: 'Brought our 4-month-old Lab for puppy kindergarten. She learned sit, down, place, and come in the first two weeks. The socialization with other puppies made the biggest difference.',
    date: 'January 2026',
    dog: 'Daisy, Labrador Retriever',
  },
  {
    name: 'Maria L.',
    text: 'I tried two other trainers before I-35 Kennel. The difference is the follow-up. They actually check in after graduation and help you work through real situations at home.',
    date: 'November 2025',
    dog: 'Buddy, Mixed Breed',
  },
]

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      {/* Hero */}
      <section className="relative bg-cream pt-20 md:pt-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[85vh] py-16 md:py-24">
            {/* Text */}
            <div className="order-2 md:order-1">
              <p className="text-sm font-semibold text-forest uppercase tracking-widest mb-4">
                Lorena, TX
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-forest-dark leading-[1.1] mb-6">
                Trained dogs.<br />
                <span className="italic text-forest">Calm homes.</span>
              </h1>
              <p className="text-base sm:text-lg text-forest-dark/70 leading-relaxed max-w-md mb-8">
                Board and train, obedience, puppy kindergarten, and behavioral modification
                on 14 acres along the I-35 corridor south of Waco. 4.7 Google rating from
                20 reviews.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+12543393426"
                  className="inline-flex items-center justify-center gap-2 bg-forest text-cream px-6 py-3 font-semibold rounded hover:bg-forest-light transition-colors duration-200"
                >
                  <Phone size={18} />
                  Call (254) 339-3426
                </a>
                <Link
                  to="/programs"
                  className="inline-flex items-center justify-center gap-2 border-2 border-forest text-forest px-6 py-3 font-semibold rounded hover:bg-forest hover:text-cream transition-colors duration-200"
                >
                  View Programs
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Photo */}
            <div className="order-1 md:order-2 relative">
              <div className="aspect-[4/5] rounded overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80"
                  alt="Dog with handler during training session at I-35 Kennel"
                  className="w-full h-full object-cover hero-ken-burns"
                  width={800}
                  height={1000}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {/* Floating trust badge */}
              <div className="absolute bottom-4 right-4 bg-cream/95 backdrop-blur-sm rounded px-4 py-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <Star size={18} className="text-forest fill-forest" />
                  <span className="font-display text-lg font-semibold text-forest-dark">4.7</span>
                  <span className="text-sm text-forest-dark/60">from 20 reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="bg-cream-dark py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest-dark mb-4">
            20 REVIEWS. TRAINED DOGS. CALM HOMES.
          </h2>
          <p className="text-forest-dark/70 max-w-2xl mb-12">
            Six programs for every stage of your dog's life. From 8-week-old puppies to
            adult dogs with deep behavioral patterns. Every program ends with a real-world
            graduation test.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {programs.map((program) => (
              <Link
                key={program.name}
                to="/programs"
                className="group bg-cream rounded overflow-hidden border border-sand hover:border-forest/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={program.img}
                    alt={program.alt}
                    className="w-full h-full object-cover transition-transform duration-400 group-hover:scale-105"
                    width={600}
                    height={400}
                    loading="lazy"
                  />
                </div>
                <div className="p-5 border-l-2 border-transparent group-hover:border-forest transition-colors duration-300">
                  <h3 className="font-display text-xl font-semibold text-forest-dark mb-2">
                    {program.name}
                  </h3>
                  <p className="text-sm text-forest-dark/70 leading-relaxed mb-3">
                    {program.desc}
                  </p>
                  <p className="text-xs text-forest font-medium">
                    Ideal for: {program.ideal}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-forest font-semibold hover:gap-3 transition-all duration-200"
            >
              See all 6 programs
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* The I-35 Method (Process Strip) */}
      <section className="bg-forest-dark py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-cream/50 uppercase tracking-widest mb-3">
            The I-35 Method
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cream mb-12">
            EVALUATE. PLAN. TRAIN. GRADUATE.
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.num} className="relative">
                <span className="font-display text-5xl font-bold text-cream/10 mb-2 block">
                  {step.num}
                </span>
                <h3 className="font-display text-xl font-semibold text-cream mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-cream/60 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest-dark mb-12 text-center">
            What owners are saying
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-cream-dark rounded p-6 border border-sand"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-forest fill-forest" />
                  ))}
                </div>
                <p className="text-forest-dark/80 text-sm leading-relaxed mb-4 italic font-display text-base">
                  "{t.text}"
                </p>
                <div className="border-t border-sand pt-3">
                  <p className="font-semibold text-sm text-forest-dark">{t.name}</p>
                  <p className="text-xs text-forest-dark/50">{t.dog} | {t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-forest py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Star size={20} className="text-cream/80" />
              </div>
              <p className="font-display text-3xl font-bold text-cream">4.7</p>
              <p className="text-xs text-cream/60 mt-1">Google Rating</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Award size={20} className="text-cream/80" />
              </div>
              <p className="font-display text-3xl font-bold text-cream">20</p>
              <p className="text-xs text-cream/60 mt-1">Five-Star Reviews</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Users size={20} className="text-cream/80" />
              </div>
              <p className="font-display text-3xl font-bold text-cream">14</p>
              <p className="text-xs text-cream/60 mt-1">Acres of Training Ground</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock size={20} className="text-cream/80" />
              </div>
              <p className="font-display text-3xl font-bold text-cream">6</p>
              <p className="text-xs text-cream/60 mt-1">Training Programs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pre-footer CTA */}
      <section className="bg-cream py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-forest-dark mb-4">
            Ready to start training?
          </h2>
          <p className="text-forest-dark/70 mb-8 max-w-xl mx-auto">
            Every program begins with a free temperament evaluation. Call us to schedule
            yours, or fill out our contact form and we will call you back within one
            business day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+12543393426"
              className="inline-flex items-center justify-center gap-2 bg-forest text-cream px-8 py-3.5 font-semibold rounded hover:bg-forest-light transition-colors duration-200"
            >
              <Phone size={18} />
              Call (254) 339-3426
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-forest text-forest px-8 py-3.5 font-semibold rounded hover:bg-forest hover:text-cream transition-colors duration-200"
            >
              Contact Form
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
