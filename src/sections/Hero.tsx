import { Rule } from '../components/ui/Ornaments'
import { PROFILE } from '../content'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title">
        {PROFILE.role}
      </h1>
      <Rule className="hero__rule" />
      <p className="hero__pitch">
        {PROFILE.pitch.map((sentence) => (
          <span key={sentence} className="hero__pitch-line">
            {sentence}
          </span>
        ))}
      </p>
    </section>
  )
}
