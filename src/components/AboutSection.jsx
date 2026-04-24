import { motion } from 'framer-motion'
import { aboutContent } from '../data/siteContent'
import { fadeUp } from '../utils/animations'

function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <motion.img
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          src={aboutContent.image}
          alt="Warm Kashmiri restaurant ambience"
          className="h-[360px] w-full rounded-3xl object-cover shadow-premium sm:h-[500px]"
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="space-y-5"
        >
          <motion.div variants={fadeUp} custom={0.05} className="gold-line" />
          <motion.h2 variants={fadeUp} custom={0.12} className="section-title">
            {aboutContent.title}
          </motion.h2>
          <motion.p variants={fadeUp} custom={0.2} className="text-base leading-relaxed sm:text-lg">
            {aboutContent.description}
          </motion.p>
          <motion.p variants={fadeUp} custom={0.28} className="text-base leading-relaxed sm:text-lg">
            {aboutContent.supportingText}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
