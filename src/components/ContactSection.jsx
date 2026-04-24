import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../data/siteContent'
import { fadeUp } from '../utils/animations'

function ContactSection() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}`

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-4"
        >
          <motion.div variants={fadeUp} custom={0.05} className="gold-line" />
          <motion.h2 variants={fadeUp} custom={0.15} className="section-title">
            Visit Us in the Heart of Srinagar
          </motion.h2>
          <motion.p variants={fadeUp} custom={0.22}>
            {siteConfig.contact.address}
          </motion.p>
          <motion.p variants={fadeUp} custom={0.29}>
            Phone: {siteConfig.contact.phone}
          </motion.p>
          <motion.p variants={fadeUp} custom={0.36}>
            Email: {siteConfig.contact.email}
          </motion.p>
          <motion.div variants={fadeUp} custom={0.43}>
            <p className="mb-2 font-semibold text-kashmir-maroon">Business Hours</p>
            {siteConfig.contact.businessHours.map((hour) => (
              <p key={hour}>{hour}</p>
            ))}
          </motion.div>
          <motion.a
            variants={fadeUp}
            custom={0.5}
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95"
          >
            <FaWhatsapp className="text-lg" />
            Chat on WhatsApp
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-3xl border border-kashmir-gold/40 shadow-premium"
        >
          <iframe
            src={siteConfig.contact.mapEmbedUrl}
            title="Restaurant location map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
