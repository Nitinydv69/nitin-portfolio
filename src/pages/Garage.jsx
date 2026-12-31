import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Garage() {
  return (
    <main className="garage-page">
      <div className="section-label">01 / THE GARAGE — THINGS MADE, QUESTIONS CHASED</div>
      <header className="garage-heading">
        <h1>The Garage<span>.</span></h1>
        <p>Projects, research, experiments, and the problems that made me build them. Some are polished, some are still evolving. All of them taught me something.</p>
      </header>

      <section className="garage-projects">
        <Link to="/garage/mars" className="garage-project-card">
          <div className="garage-project-art"><img className="garage-mars-icon" src="/images/mars-anime-planet.svg" alt="Anime-inspired Mars planet illustration" /><span>PROJECT 001 / LIVE</span></div>
          <div className="garage-project-copy">
            <div className="section-label">RECOMMENDER SYSTEMS · PYTHON · STREAMLIT</div>
            <h2>MARS<span>.</span></h2>
            <p>A mood-based anime recommender. Pick how you feel, explore a few genres, or let the system surprise you with what to watch next.</p>
            <span className="garage-project-link">Explore project <ArrowUpRight size={16}/></span>
          </div>
        </Link>
      </section>
      <p className="garage-footnote">More projects are being moved into the garage. One at a time, and properly.</p>
    </main>
  )
}
