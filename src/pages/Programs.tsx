import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ChevronRight } from 'lucide-react'

interface Program {
  id: string
  name: string
  tagline: string
  description: string
  details: string[]
  ideal: string
  duration: string
  img: string
  alt: string
}

const programs: Program[] = [
  {
    id: 'board-train',
    name: 'Board & Train',
    tagline: 'Immersive training on 14 acres, 7 days a week.',
    description:
      'Your dog lives at our facility for 2 to 4 weeks of structured, daily training. We handle obedience fundamentals, impulse control, recall, and leash manners in a controlled environment before proofing skills in real-world distractions. You receive video updates and a handler transfer session before graduation.',
    details: [
      'Marker-based positive reinforcement',
      'Daily socialization with balanced playgroups',
      'Structured crate and place training',
      'Real-world proofing at local parks and trails',
      'Owner transfer session included',
      'Post-graduation check-in calls',
    ],
    ideal: 'Busy families, working professionals, dogs needing an intensive reset',
    duration: '2 to 4 weeks',
    img: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=700&q=80',
    alt: 'Dog in board and train intensive program',
  },
  {
    id: 'obedience',
    name: 'Basic Obedience',
    tagline: 'The foundation every dog needs.',
    description:
      'Sit, down, stay, come, heel, and leash manners. This six-week program covers the core commands that make daily life with your dog predictable and enjoyable. Group format keeps costs down while providing controlled socialization. Private sessions available for dogs that need individual attention.',
    details: [
      'Sit, down, stay, come, heel',
      'Loose-leash walking',
      'Impulse control around food and doors',
      'Leave it and drop it',
      'Recall at increasing distances',
      'Group socialization in a controlled setting',
    ],
    ideal: 'New dog owners, adolescent dogs, dogs pulling on leash',
    duration: '6 weeks (group) or 4 sessions (private)',
    img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=700&q=80',
    alt: 'Dogs practicing obedience commands outdoors',
  },
  {
    id: 'puppy',
    name: 'Puppy Kindergarten',
    tagline: 'Start early. Skip the problem behaviors.',
    description:
      'The window for socialization closes around 16 weeks. Our puppy program capitalizes on that critical period with structured exposure to surfaces, sounds, people, and other puppies. We introduce the first 15 commands, establish bite inhibition, and build a puppy that is confident around the world.',
    details: [
      'Socialization with age-matched puppies',
      'Bite inhibition and mouthing control',
      'Crate training and potty training foundations',
      'First 15 commands introduced',
      'Surface and sound exposure protocol',
      'Handling exercises for vet and groomer readiness',
    ],
    ideal: 'Puppies 8 weeks to 5 months',
    duration: '4 weeks',
    img: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=700&q=80',
    alt: 'Puppy in early socialization training',
  },
  {
    id: 'advanced',
    name: 'Advanced / Off-Leash',
    tagline: 'Freedom your dog earned.',
    description:
      'For dogs that have completed basic obedience and are ready for off-leash reliability, distance commands, and advanced impulse control. We proof recall in high-distraction environments including trails, open fields, and public spaces. Your dog learns to make good choices even when you are 100 yards away.',
    details: [
      'Off-leash recall in high-distraction settings',
      'Distance sit, down, and place commands',
      'Advanced impulse control with food and wildlife',
      'Emergency stop and redirection',
      'Public access manners',
      'Real-world proofing on trails and in town',
    ],
    ideal: 'Dogs with solid basic obedience, trail and outdoor enthusiasts',
    duration: '4 to 6 weeks',
    img: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=700&q=80',
    alt: 'Dog demonstrating off-leash obedience outdoors',
  },
  {
    id: 'behavioral',
    name: 'Behavioral Modification',
    tagline: 'Aggression, anxiety, reactivity. We work through it.',
    description:
      'Some dogs need more than obedience. Leash reactivity, resource guarding, separation anxiety, fear-based aggression, and dog-to-dog issues require a structured behavior modification plan. We assess the root cause, build a desensitization and counter-conditioning protocol, and teach you how to maintain the progress at home.',
    details: [
      'Leash reactivity and lunging',
      'Resource guarding (food, toys, space)',
      'Separation anxiety protocols',
      'Fear-based and territorial aggression',
      'Dog-to-dog and dog-to-human reactivity',
      'Structured desensitization and counter-conditioning',
    ],
    ideal: 'Dogs with specific behavioral challenges, owners who have tried general obedience without results',
    duration: 'Varies by case (typically 6 to 12 weeks)',
    img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?w=700&q=80',
    alt: 'Dog working through behavioral modification with trainer',
  },
  {
    id: 'private',
    name: 'Private Lessons',
    tagline: 'One-on-one, tailored to your dog.',
    description:
      'Scheduled sessions at our facility or at your home. We address whatever your dog needs, whether that is a specific skill, a behavioral concern, or preparation for a therapy dog evaluation. Private lessons let us move at your dog\'s pace with zero distractions from other dogs.',
    details: [
      'Customized lesson plan per session',
      'In-facility or in-home options',
      'One trainer, one dog, one handler',
      'Flexible scheduling including weekends',
      'AKC CGC test preparation available',
      'Therapy dog evaluation readiness',
    ],
    ideal: 'Dogs with unique needs, owners wanting one-on-one attention, therapy dog candidates',
    duration: 'Per session (typically 60 minutes)',
    img: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=700&q=80',
    alt: 'One-on-one private dog training session',
  },
]

export default function Programs() {
  return (
    <main id="main" tabIndex={-1} className="pt-20 md:pt-24">
      {/* Header */}
      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-forest uppercase tracking-widest mb-3">
            Training Programs
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest-dark mb-4">
            6 programs. Every life stage.
          </h1>
          <p className="text-forest-dark/70 max-w-2xl">
            From 8-week-old puppies to adult dogs with deep behavioral patterns.
            Every program starts with a free temperament evaluation and ends with
            a real-world graduation test.
          </p>
        </div>
      </section>

      {/* Quick Nav */}
      <div className="bg-cream-dark border-y border-sand sticky top-16 md:top-20 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {programs.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="text-sm px-4 py-2 rounded border border-sand text-forest-dark/70 hover:border-forest hover:text-forest transition-colors duration-200 whitespace-nowrap"
              >
                {p.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Programs */}
      <section className="bg-cream py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
          {programs.map((program, idx) => (
            <article
              key={program.id}
              id={program.id}
              className="scroll-mt-32 grid md:grid-cols-2 gap-8 md:gap-12 items-start"
            >
              <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                <div className="aspect-[4/3] rounded overflow-hidden">
                  <img
                    src={program.img}
                    alt={program.alt}
                    className="w-full h-full object-cover"
                    width={700}
                    height={525}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                <h2 className="font-display text-3xl font-semibold text-forest-dark mb-2">
                  {program.name}
                </h2>
                <p className="font-display text-lg italic text-forest mb-4">
                  {program.tagline}
                </p>
                <p className="text-forest-dark/70 leading-relaxed mb-6">
                  {program.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {program.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-forest-dark/70">
                      <ChevronRight size={14} className="mt-0.5 text-forest flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2 text-sm border-t border-sand pt-4">
                  <p>
                    <span className="font-semibold text-forest-dark">Ideal for:</span>{' '}
                    <span className="text-forest-dark/70">{program.ideal}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-forest-dark">Duration:</span>{' '}
                    <span className="text-forest-dark/70">{program.duration}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest-dark py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl font-semibold text-cream mb-4">
            Which program fits your dog?
          </h2>
          <p className="text-cream/60 mb-8">
            Call for a free temperament evaluation. We will watch your dog for 30 minutes,
            discuss your goals, and recommend the right path forward. No pressure, no
            commitment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+12543393426"
              className="inline-flex items-center justify-center gap-2 bg-cream text-forest-dark px-8 py-3.5 font-semibold rounded hover:bg-cream-dark transition-colors"
            >
              <Phone size={18} />
              Call (254) 339-3426
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-cream/40 text-cream px-8 py-3.5 font-semibold rounded hover:bg-cream/10 transition-colors"
            >
              Send a Message
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
