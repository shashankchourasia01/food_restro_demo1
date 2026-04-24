import { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../data/siteContent'
import { fadeUp } from '../utils/animations'

const initialForm = {
  name: '',
  phone: '',
  guests: '',
  date: '',
  time: '',
  message: '',
}

function BookingSection() {
  const [formData, setFormData] = useState(initialForm)
  const [isReady, setIsReady] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    if (!formData.name || !formData.phone || !formData.guests || !formData.date || !formData.time) {
      return
    }

    setIsReady(true)
    const message = [
      `Reservation Request - ${siteConfig.restaurantName}`,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Guests: ${formData.guests}`,
      `Date: ${formData.date}`,
      `Time: ${formData.time}`,
      `Special Request: ${formData.message || 'None'}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setFormData(initialForm)
  }

  return (
    <section id="booking" className="bg-kashmir-maroon py-16 text-kashmir-cream sm:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-5"
        >
          <motion.p variants={fadeUp} custom={0.05} className="text-xs uppercase tracking-[0.2em] text-kashmir-gold">
            Reserve Your Experience
          </motion.p>
          <motion.h2 variants={fadeUp} custom={0.15} className="font-display text-4xl sm:text-5xl">
            Book a Table for Authentic Kashmiri Hospitality
          </motion.h2>
          <motion.p variants={fadeUp} custom={0.25} className="max-w-lg text-kashmir-cream/90">
            Plan your meal in advance and let us prepare a soulful dining experience for you.
          </motion.p>
          {isReady && (
            <p className="rounded-lg border border-kashmir-gold/40 bg-kashmir-gold/20 px-4 py-3 text-sm">
              Redirecting to WhatsApp with your booking details.
            </p>
          )}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          onSubmit={onSubmit}
          className="grid grid-cols-1 gap-4 rounded-3xl bg-kashmir-cream p-5 text-kashmir-walnut sm:grid-cols-2 sm:p-7"
        >
          <input name="name" value={formData.name} onChange={onChange} required placeholder="Name" className="rounded-lg border border-kashmir-gold/40 p-3 outline-none focus:border-kashmir-maroon" />
          <input name="phone" value={formData.phone} onChange={onChange} required placeholder="Phone Number" className="rounded-lg border border-kashmir-gold/40 p-3 outline-none focus:border-kashmir-maroon" />
          <input name="guests" value={formData.guests} onChange={onChange} required type="number" min="1" placeholder="Number of Guests" className="rounded-lg border border-kashmir-gold/40 p-3 outline-none focus:border-kashmir-maroon" />
          <input name="date" value={formData.date} onChange={onChange} required type="date" className="rounded-lg border border-kashmir-gold/40 p-3 outline-none focus:border-kashmir-maroon" />
          <input name="time" value={formData.time} onChange={onChange} required type="time" className="rounded-lg border border-kashmir-gold/40 p-3 outline-none focus:border-kashmir-maroon" />
          <textarea name="message" value={formData.message} onChange={onChange} placeholder="Special request (optional)" className="rounded-lg border border-kashmir-gold/40 p-3 outline-none focus:border-kashmir-maroon sm:col-span-2" rows="4" />
          <button type="submit" className="rounded-full bg-kashmir-maroon px-6 py-3 text-sm font-semibold text-kashmir-cream transition hover:bg-kashmir-walnut sm:col-span-2">
            Confirm via WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  )
}

export default BookingSection
