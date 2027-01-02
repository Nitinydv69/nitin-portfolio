import { ArrowUpRight, FlaskConical, Network, BrainCircuit, ChartNoAxesCombined, Utensils, Calculator } from 'lucide-react'
import { Link } from 'react-router-dom'

const projects = [
  {
    number: '001', name: 'BurnoutSense', type: 'ML ENGINEERING / CLOUD',
    description: 'A student mental-health risk prediction prototype with a Streamlit interface, FastAPI inference service and a documented Cloud Run deployment setup.',
    tags: ['Python', 'Scikit-learn', 'FastAPI', 'GCP'], status: 'MODEL + API',
    href: 'https://github.com/Nitinydv69/burnoutsense', icon: BrainCircuit, tone: 'lime',
  },
  {
    number: '002', name: 'Stack Overflow & AI', type: 'RESEARCH / STATISTICAL LEARNING',
    description: 'An investigation into whether generative AI adoption is associated with developers visiting Stack Overflow less for simple questions.',
    tags: ['R', 'PCA', 'PAM', 'Logistic regression'], status: 'RESEARCH',
    href: 'https://github.com/Nitinydv69/stack-overflow-behaviour-change-with-ai', icon: Network, tone: 'blue',
  },
  {
    number: '003', name: 'Adaptive Hedge', type: 'ONLINE LEARNING / ALGORITHMS',
    description: 'A from-scratch comparison of fixed-rate Hedge and AdaHedge across stochastic, low-gap, switching and alternating loss sequences.',
    tags: ['Python', 'NumPy', 'Online learning'], status: 'EXPERIMENTS',
    href: 'https://github.com/Nitinydv69/Adaptive_hedge-ML', icon: Calculator, tone: 'mint',
  },
  {
    number: '004', name: 'EuroLunch', type: 'DATA PRODUCT / ECONOMICS',
    description: 'An evolving lunch-cost comparison tool. The current seven-country prototype is the starting point for a sourced EU27 capital-city dataset.',
    tags: ['Python', 'Pandas', 'Streamlit'], status: 'IN PROGRESS',
    href: 'https://github.com/Nitinydv69/eurolunch-dashboard', icon: Utensils, tone: 'amber',
  },
  {
    number: '005', name: 'Sales Desk', type: 'BUSINESS ANALYTICS / AUTOMATION',
    description: 'A practical workspace for cleaning sales exports, exploring KPIs and trends, and downloading reusable summaries with an audit trail.',
    tags: ['Python', 'Pandas', 'Plotly', 'Streamlit'], status: 'INTERACTIVE APP',
    href: 'https://github.com/Nitinydv69/sales-dashboard', demo: 'https://sales-dashboard-ny.streamlit.app/', icon: ChartNoAxesCombined, tone: 'blue',
  },
]

export default function Garage() {
  return (
    <main className="garage-page">
      <div className="section-label">01 / THE GARAGE — THINGS MADE, QUESTIONS CHASED</div>
      <header className="garage-heading">
        <h1>The Garage<span>.</span></h1>
        <p>Projects, research, experiments, and the problems that made me build them. Some are polished, some are still evolving. All of them taught me something.</p>
      </header>

      <section className="garage-featured">
        <Link to="/garage/mars" className="garage-feature-card">
          <div className="garage-feature-art">
            <img src="/images/mars-anime-planet.svg" alt="Anime-inspired Mars planet illustration" />
            <span>FEATURED PROJECT / 000</span>
            <div className="garage-feature-orbit orbit-one" />
            <div className="garage-feature-orbit orbit-two" />
          </div>
          <div className="garage-feature-copy">
            <div className="section-label">RECOMMENDER SYSTEMS · PYTHON · STREAMLIT</div>
            <h2>MARS<span>.</span></h2>
            <p>A mood-based anime recommender. Pick how you feel, explore a few genres, or let the system surprise you with what to watch next.</p>
            <span className="garage-project-link">Explore MARS <ArrowUpRight size={16}/></span>
          </div>
        </Link>
      </section>

      <div className="garage-list-heading">
        <div>
          <div className="section-label">THE WORKBENCH / 001–005</div>
          <h2>More things in motion<span>.</span></h2>
        </div>
        <p>Research, systems and useful little tools. Open a project to see the code and details.</p>
      </div>

      <section className="garage-project-grid">
        {projects.map((project) => {
          const Icon = project.icon
          return (
            <article className={`garage-card garage-card-${project.tone}`} key={project.number}>
              <div className="garage-card-top">
                <span className="garage-card-number">PROJECT / {project.number}</span>
                <span className="garage-card-status">{project.status}</span>
              </div>
              <div className="garage-card-icon"><Icon size={25} strokeWidth={1.5}/></div>
              <div className="section-label">{project.type}</div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="garage-card-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="garage-card-bottom">
                <a href={project.href} target="_blank" rel="noreferrer">View source <ArrowUpRight size={15}/></a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}
              </div>
            </article>
          )
        })}
      </section>
      <p className="garage-footnote">The garage is never really finished. New experiments find their way in as they become worth sharing.</p>
    </main>
  )
}
