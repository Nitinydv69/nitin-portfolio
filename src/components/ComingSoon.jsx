import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function ComingSoon({ number, title, description }) {
  return (
    <section className="coming-soon">
      <span className="eyebrow">{number} / ROOM UNDER CONSTRUCTION</span>

      <h1>{title}</h1>

      <p>{description}</p>

      <Link to="/" className="hero-cta">
        <ArrowLeft size={16} />
        BACK TO THE DIARY
      </Link>
    </section>
  )
}