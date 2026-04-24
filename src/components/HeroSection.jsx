import { motion } from 'framer-motion'
import { heroContent } from '../data/siteContent'
import { fadeUp, softZoom } from '../utils/animations'

function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-kashmir-pattern py-16 sm:py-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6"
        >
          <motion.p
            variants={fadeUp}
            custom={0.05}
            className="inline-block rounded-full border border-kashmir-gold/60 bg-kashmir-cream px-4 py-1 text-xs uppercase tracking-[0.2em] text-kashmir-maroon"
          >
            Kashmiri Fine Dining
          </motion.p>
          <motion.h1
            variants={fadeUp}
            custom={0.12}
            className="font-display text-5xl font-semibold leading-tight text-kashmir-maroon sm:text-6xl"
          >
            {heroContent.title}
          </motion.h1>
          <motion.p variants={fadeUp} custom={0.2} className="max-w-xl text-base sm:text-lg">
            {heroContent.subtitle}
          </motion.p>
          <motion.div variants={fadeUp} custom={0.28} className="flex flex-wrap gap-4">
            <a
              href="#booking"
              className="rounded-full bg-kashmir-maroon px-6 py-3 text-sm font-semibold text-kashmir-cream transition hover:bg-kashmir-walnut"
            >
              Book a Table
            </a>
            <a
              href="#menu"
              className="rounded-full border border-kashmir-maroon px-6 py-3 text-sm font-semibold text-kashmir-maroon transition hover:bg-kashmir-maroon hover:text-kashmir-cream"
            >
              Explore Menu
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={softZoom}
          className="relative"
        >
          <div className="absolute -left-6 -top-6 h-20 w-20 rounded-full bg-kashmir-gold/40 blur-xl" />
          <div className="absolute -bottom-4 -right-4 h-20 w-20 rounded-full bg-kashmir-maroon/30 blur-xl" />
          <img
            src={heroContent.image}
            alt="Kashmiri cuisine platter"
            className="h-[420px] w-full rounded-3xl object-cover shadow-premium sm:h-[520px]"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
