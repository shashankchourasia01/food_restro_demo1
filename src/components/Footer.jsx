import { FaFacebookF, FaInstagram, FaTripadvisor } from 'react-icons/fa'
import { siteConfig } from '../data/siteContent'

function Footer() {
  return (
    <footer className="border-t border-kashmir-gold/30 bg-kashmir-walnut py-10 text-kashmir-cream">
      <div className="section-shell grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="font-display text-3xl">{siteConfig.restaurantName}</h3>
          <p className="mt-2 text-sm text-kashmir-cream/80">{siteConfig.tagline}</p>
        </div>

        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-kashmir-gold">Quick Links</p>
          <div className="flex flex-wrap gap-4 text-sm">
            {siteConfig.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-kashmir-gold">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-kashmir-gold">Follow Us</p>
          <div className="flex items-center gap-3">
            {[FaInstagram, FaFacebookF, FaTripadvisor].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                aria-label="Social media"
                className="rounded-full border border-kashmir-gold/50 p-2 hover:bg-kashmir-gold/20"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
