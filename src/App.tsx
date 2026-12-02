import Backdrop from './components/backdrop/Backdrop'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import { useReveal } from './reveal/useReveal'
import './reveal/reveal.css'

export default function App() {
  useReveal()

  return (
    <>
      <Backdrop />
      <Navbar />
      <main id="top" className="page">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
