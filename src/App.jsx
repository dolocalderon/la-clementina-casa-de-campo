import { MotionConfig } from 'framer-motion'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Hero from './components/sections/Hero'
import Facts from './components/sections/Facts'
import About from './components/sections/About'
import Spaces from './components/sections/Spaces'
import Moments from './components/sections/Moments'
import Gallery from './components/sections/Gallery'
import BeforeBooking from './components/sections/BeforeBooking'
import Location from './components/sections/Location'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-x-clip">
        <Hero />
        <Facts />
        <About />
        <Spaces />
        <Moments />
        <Gallery />
        <BeforeBooking />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
