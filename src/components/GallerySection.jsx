import { motion } from 'framer-motion'
import { galleryImages } from '../data/siteContent'
import { fadeUp, staggerContainer } from '../utils/animations'

function GallerySection() {
  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="section-shell">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-10 space-y-3 text-center"
        >
          <motion.div variants={fadeUp} custom={0.05} className="mx-auto gold-line" />
          <motion.h2 variants={fadeUp} custom={0.15} className="section-title">
            Ambience & Gallery
          </motion.h2>
          <motion.p variants={fadeUp} custom={0.25} className="mx-auto max-w-2xl">
            A glimpse into our saffron-lit halls, handcrafted platters, and evenings by warm walnut tones.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-4 md:grid-cols-3"
        >
          {galleryImages.map((image, idx) => (
            <motion.figure
              key={image}
              variants={fadeUp}
              custom={idx * 0.05}
              whileHover={{ scale: 1.02 }}
              className={`overflow-hidden rounded-2xl ${idx % 3 === 0 ? 'md:row-span-2' : ''}`}
            >
              <img
                src={image}
                alt="Restaurant ambience and dishes"
                className={`h-full w-full object-cover ${idx % 3 === 0 ? 'min-h-[320px]' : 'min-h-[160px]'}`}
              />
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default GallerySection
