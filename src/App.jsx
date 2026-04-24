import AboutSection from './components/AboutSection'
import BookingSection from './components/BookingSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import GallerySection from './components/GallerySection'
import HeroSection from './components/HeroSection'
import MenuHighlights from './components/MenuHighlights'
import Navbar from './components/Navbar'

function App() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuHighlights />
      <GallerySection />
      <BookingSection />
      <ContactSection />
      <Footer />
    </main>
  )
}

export default App
