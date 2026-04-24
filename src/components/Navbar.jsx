import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { siteConfig } from '../data/siteContent'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-kashmir-gold/30 bg-kashmir-cream/90 backdrop-blur-md">
      <nav className="section-shell flex items-center justify-between py-4">
        <a href="#home" className="font-display text-3xl font-semibold text-kashmir-maroon">
          {siteConfig.restaurantName}
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium tracking-wide text-kashmir-walnut transition hover:text-kashmir-maroon"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-2xl text-kashmir-maroon md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-kashmir-gold/30 bg-kashmir-cream md:hidden"
        >
          <ul className="section-shell flex flex-col gap-4 py-5">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-sm font-medium tracking-wide text-kashmir-walnut"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </header>
  )
}

export default Navbar
