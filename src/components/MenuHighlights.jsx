import { motion } from 'framer-motion'
import { menuHighlights } from '../data/siteContent'
import { fadeUp, staggerContainer } from '../utils/animations'

function MenuHighlights() {
  return (
    <section id="menu" className="bg-kashmir-maroon/5 py-16 sm:py-24">
      <div className="section-shell">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 space-y-3 text-center"
        >
          <motion.div variants={fadeUp} custom={0.05} className="mx-auto gold-line" />
          <motion.h2 variants={fadeUp} custom={0.15} className="section-title">
            Signature Dishes
          </motion.h2>
          <motion.p variants={fadeUp} custom={0.25} className="mx-auto max-w-2xl">
            Curated classics from our wazwan kitchen, plated with royal warmth and timeless taste.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {menuHighlights.map((dish, index) => (
            <motion.article
              key={dish.name}
              variants={fadeUp}
              custom={index * 0.06}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-2xl border border-kashmir-gold/30 bg-kashmir-cream shadow-premium"
            >
              <img src={dish.image} alt={dish.name} className="h-48 w-full object-cover" />
              <div className="space-y-2 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-2xl text-kashmir-maroon">{dish.name}</h3>
                  <span className="rounded-full bg-kashmir-maroon px-3 py-1 text-xs text-kashmir-cream">
                    {dish.price}
                  </span>
                </div>
                <p className="text-sm leading-relaxed">{dish.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default MenuHighlights
