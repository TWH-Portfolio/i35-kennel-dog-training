import { useState } from 'react'
import { Phone, MapPin, Mail, Clock } from 'lucide-react'

const programOptions = [
  'Board & Train',
  'Basic Obedience',
  'Puppy Kindergarten',
  'Advanced / Off-Leash',
  'Behavioral Modification',
  'Private Lessons',
  'Not sure yet',
]

const contextHints: Record<string, string> = {
  'Board & Train': 'Helpful to mention: dog breed, age, current training level, and any behavioral concerns.',
  'Basic Obedience': 'Helpful to mention: dog breed, age, and the specific behaviors you want to address.',
  'Puppy Kindergarten': 'Helpful to mention: puppy breed, age in weeks, and vaccination status.',
  'Advanced / Off-Leash': 'Helpful to mention: what obedience your dog already knows and where you want off-leash reliability.',
  'Behavioral Modification': 'Helpful to mention: the specific behavior, triggers, how long it has been happening, and any prior training.',
  'Private Lessons': 'Helpful to mention: your goals, schedule preferences, and whether you prefer in-facility or in-home sessions.',
  'Not sure yet': 'No worries. Tell us about your dog and what you are hoping to achieve, and we will recommend the right program.',
}

export default function Contact() {
  const [program, setProgram] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const honeypot = (form.elements.namedItem('company_website') as HTMLInputElement)?.value
    if (honeypot) return
    setSubmitted(true)
  }

  return (
    <main id="main" tabIndex={-1} className="pt-20 md:pt-24">
      {/* Header */}
      <section className="bg-cream py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-forest uppercase tracking-widest mb-3">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest-dark mb-4">
            Start with a conversation.
          </h1>
          <p className="text-forest-dark/70 max-w-2xl">
            Call us directly for the fastest response, or fill out the form below
            and we will call you back within one business day.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-cream-dark py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-forest-dark mb-6">
                Get in touch
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-forest/10 rounded flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-forest" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">Phone</p>
                    <a
                      href="tel:+12543393426"
                      className="text-forest hover:underline"
                    >
                      (254) 339-3426
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-forest/10 rounded flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-forest" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">Address</p>
                    <p className="text-forest-dark/70">
                      14886 S I 35 Frontage Rd<br />Lorena, TX 76655
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-forest/10 rounded flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-forest" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">Email</p>
                    <a
                      href="mailto:info@i35kennel.com"
                      className="text-forest hover:underline"
                    >
                      info@i35kennel.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-forest/10 rounded flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-forest" />
                  </div>
                  <div>
                    <p className="font-semibold text-forest-dark">Hours</p>
                    <p className="text-forest-dark/70 text-sm">
                      Monday - Saturday: 7:00 AM - 6:00 PM<br />
                      Sunday: By appointment
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="aspect-video rounded overflow-hidden">
                <iframe
                  title="I 35 Kennel location map"
                  src="https://maps.google.com/maps?q=14886+S+I+35+Frontage+Rd+Lorena+TX+76655&output=embed&z=14"
                  className="w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>

              {/* Booking placeholder */}
              <div className="mt-8 p-6 bg-cream rounded border border-sand">
                <p className="font-display text-lg font-semibold text-forest-dark mb-2">
                  Online Booking
                </p>
                <p className="text-sm text-forest-dark/70">
                  Online scheduling coming soon. For now, call (254) 339-3426
                  to book your evaluation or training session.
                </p>
              </div>
            </div>

            {/* Form */}
            <div>
              <h2 className="font-display text-2xl font-semibold text-forest-dark mb-6">
                Send us a message
              </h2>

              {submitted ? (
                <div role="status" aria-live="polite" className="bg-forest/10 border border-forest/20 rounded p-8 text-center">
                  <p className="font-display text-2xl font-semibold text-forest-dark mb-2">
                    Message received.
                  </p>
                  <p className="text-forest-dark/70">
                    We will call you back within one business day. If your
                    situation is urgent, call us directly at (254) 339-3426.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="company_website"
                    autoComplete="off"
                    tabIndex={-1}
                    className="absolute -left-[9999px] opacity-0 h-0 w-0"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-forest-dark mb-1">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-cream border border-sand rounded text-forest-dark focus:outline-none focus:border-forest transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-forest-dark mb-1">
                        Phone number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="w-full px-4 py-3 bg-cream border border-sand rounded text-forest-dark focus:outline-none focus:border-forest transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-forest-dark mb-1">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-cream border border-sand rounded text-forest-dark focus:outline-none focus:border-forest transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="program" className="block text-sm font-medium text-forest-dark mb-1">
                      Program interest
                    </label>
                    <select
                      id="program"
                      name="program"
                      value={program}
                      onChange={(e) => setProgram(e.target.value)}
                      className="w-full px-4 py-3 bg-cream border border-sand rounded text-forest-dark focus:outline-none focus:border-forest transition-colors"
                    >
                      <option value="">Select a program</option>
                      {programOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {program && contextHints[program] && (
                      <p className="mt-2 text-xs text-forest/80 italic">
                        {contextHints[program]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="dog-info" className="block text-sm font-medium text-forest-dark mb-1">
                      Tell us about your dog
                    </label>
                    <textarea
                      id="dog-info"
                      name="dog-info"
                      rows={4}
                      placeholder="Breed, age, and what you are hoping training will change."
                      className="w-full px-4 py-3 bg-cream border border-sand rounded text-forest-dark focus:outline-none focus:border-forest transition-colors resize-y"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-forest-dark mb-1">
                      Anything else?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className="w-full px-4 py-3 bg-cream border border-sand rounded text-forest-dark focus:outline-none focus:border-forest transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-forest text-cream px-6 py-3.5 font-semibold rounded hover:bg-forest-light transition-colors duration-200"
                  >
                    Send Message
                  </button>

                  <p className="text-xs text-forest-dark/50 text-center">
                    We respond within one business day. For urgent inquiries, call (254) 339-3426.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
