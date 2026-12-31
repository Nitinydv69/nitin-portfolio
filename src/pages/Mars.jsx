import { ArrowLeft, ArrowUpRight, ExternalLink, Code2, Orbit, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const APP_URL = 'https://mars-moodbasedanimerecommendersystem.streamlit.app/'

const features = [
  ['01', 'Mood matching', 'Choose from six moods and get recommendations based on genre alignment, rating and popularity.'],
  ['02', 'Explore your way', 'Search titles, combine genre filters, or let Surprise Me choose something unexpected.'],
  ['03', 'More like this', 'Find related anime using primary-genre matches, genre overlap and rating similarity.'],
  ['04', 'Your favourites', 'Keep a personal shortlist of anime you want to come back to.'],
]

export default function Mars() {
  return (
    <main className="mars-page">
      <Link to="/garage" className="mars-back"><ArrowLeft size={15} /> Back to The Garage</Link>

      <section className="mars-hero">
        <div className="mars-hero-copy">
          <div className="section-label">THE GARAGE / PROJECT 001</div>
          <span className="mars-kicker"><Orbit size={14} /> A MOOD-BASED DISCOVERY ENGINE</span>
          <h1>MARS<span>.</span></h1>
          <h2>Stop scrolling.<br /><em>Start watching.</em></h2>
          <p>What if choosing your next anime started with how you feel, instead of another endless scroll through genres?</p>
          <div className="mars-actions">
            <a className="primary-link" href={APP_URL} target="_blank" rel="noreferrer">Launch the app <ArrowUpRight size={16} /></a>
            <a className="secondary-link" href="https://github.com/Nitinydv69/mood-anime-recommender-system" target="_blank" rel="noreferrer">View source <Code2 size={15} /></a>
          </div>
        </div>
        <div className="mars-orbit-art" aria-label="Abstract orbital illustration">
          <div className="mars-orbit orbit-one" />
          <div className="mars-orbit orbit-two" />
          <div className="mars-planet"><span>M</span></div>
          <i className="mars-moon moon-one" />
          <i className="mars-moon moon-two" />
          <span className="mars-coordinate">MOOD → MATCH → DISCOVER</span>
        </div>
      </section>

      <section className="mars-intro">
        <div className="section-label">01 / THE IDEA</div>
        <div>
          <h2>Built because choosing an anime shouldn't feel like a <em>second job.</em></h2>
          <p>MARS began with a familiar problem: sometimes you know the kind of feeling you want from a show, but you don't know what to watch. As an anime fan, I wanted to turn that small frustration into something useful — a recommender that starts with your mood and gives you somewhere to begin.</p>
          <p>What started as an academic exercise became a working Streamlit application: a small discovery system with mood-based ranking, search, filters, favourites and a few ways to wander off-course.</p>
        </div>
      </section>

      <section className="mars-features">
        <div className="section-label">02 / WHAT IT DOES</div>
        <div className="mars-feature-grid">
          {features.map(([number, title, description]) => (
            <article className="mars-feature" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mars-method">
        <div className="section-label">03 / UNDER THE HOOD</div>
        <div className="mars-method-copy">
          <h2>Not just a mood picker.<br /><em>A scoring system.</em></h2>
          <p>The mood recommender assigns weights to genres associated with each mood. It then combines the mood score with normalised user ratings and popularity to rank candidates.</p>
          <div className="mars-formula">
            <span>FINAL SCORE</span>
            <strong>0.5 × mood + 0.3 × rating + 0.2 × popularity</strong>
          </div>
          <p>The “More Like This” feature uses a separate similarity heuristic: primary-genre match, Jaccard overlap between genre lists, and rating similarity.</p>
          <div className="mars-tags"><span>PYTHON</span><span>PANDAS</span><span>STREAMLIT</span><span>PLOTLY</span><span>RECOMMENDER SYSTEMS</span></div>
        </div>
      </section>

      <section className="mars-live">
        <div className="mars-live-heading">
          <div><div className="section-label">04 / TAKE IT FOR A SPIN</div><h2>Try <em>MARS.</em></h2></div>
          <a className="secondary-link" href={APP_URL} target="_blank" rel="noreferrer">Open in a new tab <ExternalLink size={14} /></a>
        </div>
        <div className="mars-live-launch">
          <div className="mars-live-planet">
            <img src="/images/mars-anime-planet.svg" alt="MARS anime planet" />
          </div>
          <div className="mars-live-copy">
            <span className="section-label">THE APP IS READY TO EXPLORE</span>
            <h3>Your next anime<br /><em>starts with a feeling.</em></h3>
            <p>Choose a mood, discover recommendations, save favourites, and find your next watch. The interactive app opens in its own tab for the best experience.</p>
            <a className="primary-link" href={APP_URL} target="_blank" rel="noreferrer">Launch MARS <ArrowUpRight size={16} /></a>
          </div>
          <span className="mars-live-url">MARS-MOODBASEDANIMERECOMMENDERSYSTEM.STREAMLIT.APP</span>
        </div>
        <p className="mars-embed-note">MARS runs on Streamlit Community Cloud. If the app does not open, its hosting session may need a reboot.</p>
      </section>

      <section className="mars-next">
        <Sparkles size={18} />
        <p>One small system, many ways to find your next story. MARS is still evolving.</p>
        <a href="https://github.com/Nitinydv69/mood-anime-recommender-system" target="_blank" rel="noreferrer">Explore the code <ArrowUpRight size={15} /></a>
      </section>
    </main>
  )
}
