
import { useState } from 'react'
import Mars from './pages/Mars'
import Garage from './pages/Garage'
import Arcade from './pages/Arcade'
import Lab from './pages/Lab'
import Dimension from './pages/Dimension'
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowRight,
  FlaskConical,
  Box,
  Gamepad2,
  Terminal,
  Wrench,
  Cpu,
  Code2,
  MapPin,
  Network,
  Sparkles,
  Menu,
  X,
} from 'lucide-react'

const rooms = [
  { path: '/garage', name: 'The Garage', detail: 'Things I have built', icon: Wrench },
  { path: '/lab', name: 'The Lab', detail: 'Useful tools & experiments', icon: FlaskConical },
  { path: '/dimension', name: 'The Dimension', detail: 'Mathematics in motion', icon: Box },
  { path: '/arcade', name: 'The Arcade', detail: 'Games & playful ideas', icon: Gamepad2 },

]

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-nav">
      <Link to="/" className="brand">NY<span>.</span></Link>

      <nav id="primary-navigation" className={menuOpen ? 'mobile-open' : ''} aria-label="Main navigation">
        {rooms.map((room) => (
          <NavLink key={room.path} to={room.path} onClick={() => setMenuOpen(false)}>
            {room.name}
          </NavLink>
        ))}
      </nav>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <a className="nav-contact" href="mailto:nitin.yadav@studenti.unimi.it">
        Say hello <ArrowUpRight size={15} />
      </a>
    </header>
  )
}

function JournalPhoto({ className = '', label, alt, src }) {
  return (
    <figure className={`journal-photo ${className}`}>
      {src ? <img src={src} alt={alt || label || ''} loading="lazy" /> : null}
      {label ? <figcaption>{label}</figcaption> : null}
    </figure>
  )
}

function JournalEntry({ number, category, children }) {
  return (
    <article className="journal-entry">
      <div className="journal-entry-number">{number}</div>
      <div className="journal-entry-content">
        <span className="chapter-tag">{category}</span>
        {children}
      </div>
    </article>
  )
}

function StoryJourney() {
  const [expanded, setExpanded] = useState(false)

  const closeStory = () => {
    setExpanded(false)
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="journal" id="story">
      <div className="journal-preview">
        <div className="journal-preview-copy">
          <div className="section-label">
            01 / THE PERSON BEHIND THE PIXELS
          </div>

          <span className="journal-kicker">A PERSONAL FIELD NOTE</span>

          <h2>
            The Diary of<br />
            a <em>Nerdy Kid.</em>
          </h2>

          <p>
            From taking apart my first computer in Gurgaon to finding
            my way through data science, unfamiliar cities and a
            ridiculous number of side projects.
          </p>

          <p className="journal-small">
            Some code. Some mistakes. A lot of people. Still a work in progress.
          </p>

          <button
            className="journal-toggle"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-controls="full-journal"
          >
            {expanded ? 'Close the story' : 'Read the full story'}
            <ArrowRight
              size={17}
              className={expanded ? 'rotate-arrow' : ''}
            />
          </button>
        </div>

        <div className="journal-preview-visual">
          <div className="journal-cover-art" role="img" aria-label="A visual field note tracing a journey from Gurgaon to Milan">
            <span className="cover-index">PERSONAL ARCHIVE / 001—006</span>
            <div className="cover-orbit cover-orbit-one" />
            <div className="cover-orbit cover-orbit-two" />
            <div className="cover-route"><span>GURGAON</span><i /> <span>MILAN</span></div>
            <strong>STILL<br /><em>IN MOTION.</em></strong>
            <span className="cover-foot">A LIFE BUILT FROM QUESTIONS, DETOURS & PEOPLE</span>
          </div>

          <div className="journal-photo-note">
            <span>GURGAON → MILAN</span>
            <span>AN ONGOING EXPERIMENT</span>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="journal-expanded" id="full-journal">
          <div className="journal-expanded-header">
            <span className="chapter-tag">PERSONAL ARCHIVE / 001–006</span>
            <p>
              Not a CV. Not a success story. Just how things happened.
            </p>
          </div>

          <JournalEntry number="01" category="THE BEGINNING · GURGAON">
            <h3>
              I wanted to know<br />
              what was <em>inside.</em>
            </h3>

            <div className="journal-entry-grid">
              <JournalPhoto
                className="large-photo photo-computer"
                label="THE FIRST OBSESSION"
                alt="Placeholder for an early computer photograph"
              />

              <div>
                <p>
                  Around ten or eleven, I got my first computer. My first
                  instinct wasn't just to use it. I wanted to open it up
                  and understand what all those things inside actually did.
                </p>
                <p>
                  RAM, processors, motherboards, operating systems. I
                  wandered into hardware, Linux, networks and security.
                  Eventually I found Python.
                </p>
                <p>
                  My first little program was a medicine-prescribing
                  program. It probably wasn't going to revolutionise
                  healthcare, but watching a computer do something
                  because I told it to felt incredible.
                </p>
              </div>
            </div>
          </JournalEntry>

          <JournalEntry number="02" category="THE RABBIT HOLES">
            <h3>
              One curiosity kept<br />
              opening <em>doors.</em>
            </h3>

            <p>
              Python scripts became web development. Experiments with
              networks became an interest in operating systems and
              security. YouTube became an unofficial classroom, with
              NetworkChuck and Linus Tech Tips as regular visitors.
            </p>

            <p>
              I tried CCNA too. I liked the practical side much more
              than memorising theory. I still learn best by taking
              things apart, experimenting and making something.
            </p>

            <div className="journal-keywords">
              <span>NETWORKS</span>
              <span>HARDWARE</span>
              <span>LINUX</span>
              <span>PYTHON</span>
              <span>WEB DEVELOPMENT</span>
            </div>
          </JournalEntry>

          <JournalEntry number="03" category="MATHEMATICS × COMPUTERS">
            <h3>
              I liked the questions<br />
              behind <em>the code.</em>
            </h3>

            <div className="journal-entry-grid reverse-grid">
              <div>
                <p>
                  I loved mathematics and computers, so studying Computer
                  Applications felt like a natural next step. During my
                  BCA, I explored data structures, algorithms, operating
                  systems, C and C++.
                </p>
                <p>
                  Over time, I became more interested in what we could
                  understand from data, how models learn patterns, and
                  how mathematics connects to real problems.
                </p>
              </div>

              <JournalPhoto
                className="large-photo photo-university"
                src="/images/story/classroom.webp"
                label="A struggle I chose myself"
                alt="University classroom during a lecture"
              />
            </div>
          </JournalEntry>

          <JournalEntry number="04" category="THE PATH I DIDN'T TAKE · TOKYO">
            <h3>
              Sometimes the hard part<br />
              is choosing <em>your own thing.</em>
            </h3>

            <div className="journal-entry-grid">
              <JournalPhoto
                className="large-photo photo-japan"
                label="A PLACE I ONCE IMAGINED"
                alt="Placeholder for a Japan-related photograph"
              />

              <div>
                <p>
                  Japan had been on my mind for years. I loved its culture,
                  cities and, of course, anime. I spent two years learning
                  Japanese and got close to fluency. Tokyo felt like a
                  real possibility.
                </p>
                <p>
                  But I realised I was following a path that wasn't
                  entirely mine. I wanted to find out what I could
                  make of my own future.
                </p>
                <p>
                  So I looked towards Europe. And eventually, Milan.
                </p>
              </div>
            </div>

            <div className="destination-stamp">
              <span>PREVIOUS DESTINATION</span>
              <strong>TOKYO</strong>
              <ArrowRight size={19} />
              <span>NEXT STOP</span>
              <strong>MILAN</strong>
            </div>
          </JournalEntry>

          <JournalEntry number="05" category="THE UNEXPECTED ARRIVAL · MILAN">
            <h3>
              My new life started with<br />
              a <em>slight complication.</em>
            </h3>

            <div className="milan-photo-pair">
              <JournalPhoto
                className="photo-milan"
                src="/images/story/duomo.png"
                label="A city that found me"
                alt="Milan Cathedral illuminated at night beside a colourful Christmas tree"
              />
              <JournalPhoto
                className="photo-milan"
                src="/images/story/autumn_street.webp"
                label="Not getting lost anymore"
                alt="Autumn street in Milan"
              />
            </div>

            <p>
              Two days before my flight, I had an accident. My right arm
              and leg were badly injured. Then I got on a plane and arrived
              in Milan, alone, hurt, and without the faintest idea what
              I was doing.
            </p>

            <p>
              I was hostel-hopping at first. I didn't know anyone or
              the city. Eventually I went out, had a couple of beers,
              started talking to strangers, and somehow those strangers
              became friends.
            </p>

            <p>
              Living alone taught me independence, but it also made
              me more open. I learned that nobody is going to come and
              do everything for you. You have to take that first step.
            </p>

            <blockquote className="journal-quote">
              Living alone makes you more of you.
            </blockquote>
          </JournalEntry>

          <JournalEntry number="06" category="THE PEOPLE MAKE IT">
            <h3>
              What's the point if there's<br />
              nobody to <em>share it with?</em>
            </h3>

            <div className="journal-entry-grid">
              <div>
                <p>
                  I grew up surrounded by family and friends. I don't
                  think I understood how much that meant until I moved
                  away.
                </p>
                <p>
                  I love the people I've met here — friends, classmates
                  and professors. The thought of university ending is
                  genuinely a little sad. The experiences matter, but
                  the people who were there make them mean something.
                </p>
              </div>

              <JournalPhoto
                className="large-photo photo-friends"
                src="/images/story/poloroid.webp"
                label="Cause home will always be the people"
                alt="Polaroid photograph of friends together"
              />
            </div>

            <blockquote className="journal-quote friends-final-quote">
              “Nothing you do in life is legendary unless you have your
              friends there to see it.”
              <cite>— Truer words were never said.</cite>
            </blockquote>
          </JournalEntry>

          <div className="journal-ending">
            <span className="chapter-tag">END OF THIS CHAPTER</span>
            <h3>
              Still figuring it out.<br />
              <em>Thankfully.</em>
            </h3>
            <p>
              There are plenty of things I haven't learned yet. That's the fun part.
            </p>
            <button className="journal-toggle" onClick={closeStory}>
              Close the story <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <p className="eyebrow">
          <span className="status-dot" />
          MY LITTLE CORNER OF THE INTERNET
        </p>

        <h1>
          Curious by nature.<br />
          <span>Building to understand.</span>
        </h1>

        <p className="hero-description">
          Somewhere between code, mathematics, data and the occasional
          questionable idea, I keep finding things worth exploring.
        </p>

        <div className="hero-actions">
          <a href="#story" className="primary-link">
            A bit of my story <ArrowRight size={16} />
          </a>
          <Link to="/garage" className="secondary-link">
            Explore what I've built <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="hero-coordinate">
          <span>28.4595° N</span>
          <span>GURGAON → MILAN</span>
          <span>45.4642° N</span>
        </div>
      </section>

      <StoryJourney />

      <section className="rooms-section">
        <div className="section-heading">
          <div>
            <div className="section-label">02 / TAKE A LOOK AROUND</div>
            <h2>Pick a door.</h2>
          </div>
          <span className="section-aside">
            Four rooms. More things to discover.
          </span>
        </div>

        <div className="room-grid">
          {rooms.map((room, index) => {
            const Icon = room.icon

            return (
              <Link
                to={room.path}
                className="room-card"
                key={room.path}
              >
                <div className="room-card-top">
                  <span>0{index + 1}</span>
                  <Icon size={20} />
                </div>

                <div>
                  <h3>{room.name}</h3>
                  <p>{room.detail}</p>
                </div>

                <ArrowUpRight className="room-arrow" size={18} />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-heading">
          <span className="section-label">03 / THE NEXT CONVERSATION</span>
          <h2>Have something<br /><em>interesting in mind?</em></h2>
          <p>Questions, collaborations, opportunities, or a particularly good idea? My inbox is open.</p>
        </div>
        <div className="contact-details">
          <a className="contact-primary" href="mailto:nitin.yadav@studenti.unimi.it">
            <span>BEST WAY TO REACH ME · UNIVERSITY EMAIL</span>
            <strong>nitin.yadav@studenti.unimi.it</strong>
            <ArrowUpRight size={21} />
          </a>
          <a className="contact-secondary" href="mailto:nitinydv1806@gmail.com">
            <span>PERSONAL EMAIL</span>
            <strong>nitinydv1806@gmail.com</strong>
            <ArrowUpRight size={18} />
          </a>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/nitin-yadav-746464218/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
            <a href="https://github.com/Nitinydv69" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </section>
      <footer className="site-footer site-footer-contact">
        <span>NY. — STILL FIGURING IT OUT.</span>
        <span>GURUGRAM, INDIA ↔ MILAN, ITALY</span>
      </footer>
    </main>
  )
}

function RoomPage({ number, title, description }) {
  return (
    <main className="room-page">
      <div className="section-label">
        {number} / A ROOM IN THIS LITTLE WORLD
      </div>

      <h1>{title}</h1>

      <p className="hero-description">{description}</p>

      <p className="room-coming-soon">
        This room is under construction. Good things take experiments.
      </p>

      <Link to="/" className="secondary-link">
        <ArrowRight size={16} /> Back to the entrance
      </Link>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navigation />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/garage/mars"
          element={<Mars />}
        />

        <Route path="/garage" element={<Garage />} />

        <Route path="/lab" element={<Lab />} />

        <Route path="/dimension" element={<Dimension />} />

        <Route path="/arcade" element={<Arcade />} />

        <Route path="/unknown" element={<RoomPage number="05" title="The Unknown" description="A hidden room for experiments. More soon." />} />

        <Route
          path="*"
          element={
            <RoomPage
              number="404"
              title="Lost?"
              description="This path doesn't seem to exist. Try another door."
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
