import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Values from './components/Values.jsx'
import Africa from './components/Africa.jsx'
import Specialties from './components/Specialties.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Values />
      <Africa />
      <Specialties />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
