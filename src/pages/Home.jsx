
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import NetworkVisual from '../components/NetworkVisual'
import StoryChapter from '../components/StoryChapter'

const projects = [
  {
    number: '01',
    name: 'MARS',
    type: 'RECOMMENDATION SYSTEM',
    description: 'What if your next anime recommendation depended on how you feel?',
    color: 'lime',
  },
  {
    number: '02',
    name: 'BurnoutSense',
    type: 'MACHINE LEARNING',
    description: 'Exploring whether data can help identify student burnout risk.',
    color: 'blue',
  },
  {
    number: '03',
    name: 'Adaptive Hedge',
    type: 'RESEARCH / MACHINE LEARNING',
    description: 'Investigating how an algorithm can adapt its learning rate over time.',
    color: 'mint',
  },
]

export default function Home() {
  return (
    <div className="home-page">

      {/* HERO */}
      <section className="hero">
        <div className="hero-grid" />

        <div className="hero-content">
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="status-dot" />
            A PERSONAL ARCHIVE OF CURIOSITY
          </motion.div>

          <motion.p
            className="hero-overline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            THE DIARY OF A
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Nerdy <span>Kid.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            A little curiosity, a lot of questionable decisions,
            and an unreasonable number of side quests.
          </motion.p>

          <motion.a
            href="#origin"
            className="hero-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            READ MY STORY <ArrowDown size={16} />
          </motion.a>
        </div>

        <div className="hero-art">
          <NetworkVisual />
        </div>

        <div className="hero-coordinate">
          28.4595° N / 77.0266° E <span>→</span> 45.4642° N / 9.1900° E
        </div>

        <div className="hero-index">ARCHIVE NO. 001 — ORIGIN</div>
      </section>

      {/* INTRODUCTION */}
      <section className="origin-section" id="origin">
        <div className="section-meta">
          <span>01 / THE BEGINNING</span>
          <span>GURGAON, INDIA</span>
        </div>

        <div className="origin-layout">
          <div className="origin-copy">
            <span className="eyebrow">THE FIRST QUESTION</span>

            <h2>
              I was <span>10</span> when I first opened a computer.
            </h2>

            <p className="origin-lead">
              Not to fix it. Not because it was broken.
              I just wanted to know what the hell was inside.
            </p>

            <p>
              And that one question sent me down a rabbit hole that
              most kids my age probably wouldn't have understood.
              I started discovering the mysteries of RAM, circuit
              boards, processors, memory, and the operating systems
              that made everything work.
            </p>

            <p>
              What started with playing video games on my brother's
              computer slowly turned into wanting to understand
              the machine itself.
            </p>

            <p>
              Of course, understanding how something works only
              made me want to know what else I could do with it.
            </p>
          </div>

          <div className="origin-art">
            <div className="origin-art-frame">
              <div className="art-corner">FIG. 001</div>
              <div className="hardware-symbol">⌘</div>
              <div className="art-caption">
                <span>THE FIRST MACHINE</span>
                <span>EST. AGE 10</span>
              </div>
            </div>
            <span className="side-note">CURIOSITY: UNDEFINED</span>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="story-section">
        <div className="section-meta">
          <span>02 / THE RABBIT HOLE</span>
          <span>THERE WAS NO GOING BACK</span>
        </div>

        <StoryChapter
          number="01"
          eyebrow="NETWORKS · SECURITY · LINUX"
          title="Then I discovered what was behind the screen."
        >
          <p>
            Somewhere along the way, I stumbled into hacking.
            Like plenty of curious kids on the internet, I started
            experimenting with networks, security, and things I
            probably shouldn't have been messing around with.
          </p>
          <p>
            But it introduced me to something fascinating:
            the systems connecting everything behind the screen.
          </p>
          <p>
            Then came Linux. Different operating systems, terminals,
            servers, networking, and eventually Python.
          </p>
        </StoryChapter>

        <StoryChapter
          number="02"
          eyebrow="PYTHON · PROGRAMMING"
          title="I made a computer do something for me."
          accent="blue"
        >
          <p>
            I remember discovering that some of the scripts I had
            been using were written in Python. So naturally, I wanted
            to understand the language behind them.
          </p>
          <p>
            My first little program was a loop that prescribed
            medicines. Nothing revolutionary, but I was absolutely
            fascinated.
          </p>
          <p>
            I had written instructions, run a program, and made
            a computer do something for me.
          </p>
          <p className="highlight-quote">
            That feeling was addictive.
          </p>
        </StoryChapter>

        <StoryChapter
          number="03"
          eyebrow="MATHEMATICS · COMPUTER APPLICATIONS"
          title="Two things always made sense to me."
          accent="mint"
        >
          <p>
            Mathematics and computers. So, naturally, I studied
            Computer Applications. What else was I going to study?
          </p>
          <p>
            My bachelor's gave me the foundations: data structures,
            algorithms, operating systems, C, C++, and the underlying
            logic behind the software I had spent years experimenting
            with.
          </p>
          <p>
            I had already fallen in love with C++ in high school,
            but Python remained my favourite way to turn an idea
            into something real.
          </p>
        </StoryChapter>

        <StoryChapter
          number="04"
          eyebrow="JAPAN · A CHANGE OF DIRECTION"
          title="I almost made Tokyo my next home."
        >
          <p>
            While computers kept me occupied, there was another
            world I had been fascinated by for years: Japan.
          </p>
          <p>
            I grew up watching anime, became increasingly interested
            in Japanese culture, and eventually found myself dreaming
            about Tokyo. My brother was already there, surrounded
            by family and friends.
          </p>
          <p>
            So I spent two years learning Japanese. I got close,
            really close, to making it happen.
          </p>
          <p>
            But somewhere along the way, I stopped and asked myself
            what I was actually doing. I realised I was preparing
            to follow someone else's path instead of creating my own.
          </p>
          <p className="highlight-quote">
            I wanted to make my own name, and find my own way.
          </p>
        </StoryChapter>

        <StoryChapter
          number="05"
          eyebrow="MILAN · UNIVERSITY OF MILAN"
          title="A new country. Absolutely no idea what I was doing."
        >
          <p>
            Europe seemed like the next adventure. I wanted a new
            environment, different cultures, new people, and a way
            to bring together mathematics, computers, and
            understanding how the world works.
          </p>
          <p>
            Eventually, I landed in Milan to study Data Science
            for Economics and Health at the University of Milan.
          </p>
          <p>
            Two days before my flight, I got into an accident.
            I arrived with an injured right arm and leg, no familiar
            faces, and absolutely no idea what the hell I was doing.
          </p>
          <p>
            The first days weren't glamorous. I was moving between
            hostels, figuring out the city, and trying to settle in.
            But somehow, I found my people.
          </p>
          <p>
            I grabbed a couple of beers, started talking to strangers,
            and slowly built friendships with people from all over
            the world.
          </p>
          <p>
            The city I hated on my first day gradually became a place
            I genuinely loved.
          </p>
        </StoryChapter>

        <StoryChapter
          number="06"
          eyebrow="INDEPENDENCE · FRIENDSHIP · LIFE"
          title="Living alone makes you more of you."
          accent="blue"
        >
          <p>
            I had spent most of my life surrounded by family and
            friends. I was used to being part of a community,
            being there for people, and having people there for me.
          </p>
          <p>
            Living alone changed that. It taught me independence,
            but more importantly, it taught me how much people matter.
          </p>
          <p>
            It made me more open, more humble, and strangely enough,
            more myself.
          </p>
          <p className="highlight-quote">
            Nothing you do in life is legendary unless your
            friends are there to see it.
          </p>
        </StoryChapter>
      </section>

      {/* PROJECTS */}
      <section className="projects-section">
        <div className="section-meta">
          <span>03 / THINGS I'VE BUILT</span>
          <span>IDEAS MADE REAL</span>
        </div>

        <div className="projects-heading">
          <div>
            <span className="eyebrow">THE CURIOUS BUILDER</span>
            <h2>Curiosity, <span>in practice.</span></h2>
          </div>
          <Link to="/garage" className="text-link">
            EXPLORE THE GARAGE <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="home-projects">
          {projects.map((project) => (
            <motion.div
              className={`home-project project-${project.color}`}
              key={project.number}
              whileHover={{ y: -5 }}
            >
              <span className="project-number">{project.number}</span>
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Link to="/garage" aria-label={`Explore ${project.name}`}>
                <ArrowUpRight size={19} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRESENT */}
      <section className="present-section">
        <span className="eyebrow">04 / CURRENTLY FIGURING IT OUT</span>
        <h2>
          Still curious.
          <br />
          Still building.
          <br />
          <span>Still figuring it out.</span>
        </h2>

        <p>
          I'm currently exploring data science, machine learning,
          statistical modelling, and the interesting problems
          hiding between them.
        </p>

        <p>
          I don't have the entire path figured out.
          But then again, I never really did.
        </p>

        <Link to="/garage" className="hero-cta">
          SEE WHAT I'VE BEEN BUILDING <ArrowRight size={16} />
        </Link>
      </section>

      {/* EXPLORE */}
      <section className="explore-section">
        <div className="section-meta">
          <span>05 / BEYOND THE DIARY</span>
          <span>THERE'S MORE TO EXPLORE</span>
        </div>

        <h2>The rest of my little world.</h2>

        <div className="room-links">
          {[
            ['THE GARAGE', 'Projects, experiments and things built.', '/garage'],
            ['THE LAB', 'Useful tools and curious experiments.', '/lab'],
            ['THE DIMENSION', 'Mathematics you can actually play with.', '/dimension'],
            ['THE ARCADE', 'Games, jokes and questionable ideas.', '/arcade'],
          ].map(([name, description, path]) => (
            <Link to={path} className="room-link" key={path}>
              <div>
                <span>{name}</span>
                <p>{description}</p>
              </div>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <Link to="/" className="footer-brand">NY<span>.</span></Link>
        <p>Made with curiosity, coffee, and probably too much Python.</p>
        <span>© 2026 NITIN YADAV</span>
      </footer>

    </div>
  )
}
