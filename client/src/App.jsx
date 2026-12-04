import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Values from './components/Values.jsx'
import Africa from './components/Africa.jsx'
import Specialties from './components/Specialties.jsx'
import Testimonials from './components/Testimonials.jsx'
import QuoteForm from './components/QuoteForm.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import useReveal from './lib/useReveal.js'

function App() {
  useReveal()

  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Values />
        <Africa />
        <Specialties />
        <Testimonials />
        <QuoteForm />
        <Contact />
      </main>
      <div className="h-24" aria-hidden="true" />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
