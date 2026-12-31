export default function Arcade() {
  return (
    <main className="room-page arcade-page">
      <header className="arcade-header">
        <p className="eyebrow"><span className="status-dot" /> ROOM 04 / THE PLAYGROUND</p>
        <h1>The <span>Arcade.</span></h1>
        <p>Games, jokes, tiny obsessions and questionable ideas. Take a break. Stay a while.</p>
      </header>
      <section className="arcade-feature">
        <div className="arcade-feature-art" aria-hidden="true">
          <span className="arcade-art-kicker">WORD GAME / 001</span>
          <div className="arcade-art-title">THAT’S WHAT<br /><em>SHE SAID.</em></div>
          <div className="arcade-art-tiles"><span className="correct">STUCK</span><span className="close">WET</span><span>FAST</span></div>
          <span className="arcade-art-caption">SIX? NINE? WHO'S COUNTING.</span>
        </div>
        <div className="arcade-feature-copy">
          <p className="section-label">FEATURED GAME · WORDLE-ISH</p>
          <h2>TWSS<br /><em>Wordle</em></h2>
          <p>A suspicious sentence, a set of visual clues, and a very straight-faced attempt to guess every word in the right order. The illustrations are original; the interpretations are entirely your responsibility.</p>
          <div className="arcade-tags"><span>WORD PUZZLE</span><span>3 DIFFICULTY MODES</span><span>SOLO PLAY</span></div>
          <a className="arcade-play-link" href="https://that-what-she-said.streamlit.app/" target="_blank" rel="noreferrer">Play TWSS Wordle <span aria-hidden="true">↗</span></a>
          <a className="arcade-source-link" href="https://github.com/Nitinydv69/Thats-what-she-said" target="_blank" rel="noreferrer">View source on GitHub ↗</a>
        </div>
      </section>
      <div className="arcade-footer-note"><span>MORE GAMES ARE LOADING</span><span>INSERT COIN · KEEP CURIOUS</span></div>
    </main>
  )
}