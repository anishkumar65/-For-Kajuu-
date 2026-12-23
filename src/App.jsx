import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { ChevronLeft, ChevronRight, Gift, Mail, PartyPopper, Pause, Play } from "lucide-react";
import { birthdayName, letter, memories } from "./data";
import "./story.css";

const chapterCount = 5;

function Fireworks({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let particles = [];
    let animationFrame;

    const burst = () => {
      const x = Math.random() * width;
      const y = Math.random() * height * 0.55;
      for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 80,
          hue: Math.random() * 70 + 320
        });
      }
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      if (Math.random() < 0.045) burst();
      particles = particles.filter(particle => particle.life-- > 0);
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.025;
        context.beginPath();
        context.arc(particle.x, particle.y, 2.2, 0, Math.PI * 2);
        context.fillStyle = `hsla(${particle.hue}, 95%, 70%, ${particle.life / 80})`;
        context.fill();
      });
      animationFrame = requestAnimationFrame(draw);
    };

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return <canvas ref={canvasRef} className={`fireworks ${active ? "show" : ""}`} aria-hidden="true" />;
}

function Cake3D({ onCelebrate, lit }) {
  return (
    <button className="cake-scene" type="button" onClick={onCelebrate} aria-label="Tap the cake to make a wish">
      <div className="cake-shadow" />
      <div className="cake">
        <div className="tier top-tier">
          <div className="icing-drip" />
          <div className="sprinkles">✦　·　✦　·　✦</div>
        </div>
        <div className="tier bottom-tier"><div className="icing-drip" /></div>
        <div className="plate" />
        <div className="candles">
          {[0, 1, 2].map(index => (
            <div className="candle" key={index}><span className={`flame ${lit ? "lit" : ""}`} /></div>
          ))}
        </div>
      </div>
    </button>
  );
}

function Balloons() {
  const colors = ["#c87983", "#d3a75c", "#8fa17d", "#8da9bb", "#d58ea8", "#bd795e"];
  const positions = [4, 17, 29, 70, 83, 95];

  return (
    <div className="balloon-scene" aria-hidden="true">
      {colors.map((color, index) => (
        <span
          className="celebration-balloon"
          key={color}
          style={{
            "--balloon-color": color,
            "--balloon-left": `${positions[index]}%`,
            "--balloon-delay": `${index * 0.35}s`
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [chapter, setChapter] = useState(0);
  const [surprise, setSurprise] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [balloons, setBalloons] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [musicOn, setMusicOn] = useState(false);
  const ringtoneRef = useRef({ context: null, timer: null });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chapter]);

  useEffect(() => () => {
    if (ringtoneRef.current.timer) window.clearInterval(ringtoneRef.current.timer);
    if (ringtoneRef.current.context && ringtoneRef.current.context.state !== "closed") {
      ringtoneRef.current.context.close();
    }
  }, []);

  const celebrate = () => {
    setCandlesLit(false);
    setFireworks(true);
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.65 },
      colors: ["#ff75a0", "#ffc2d7", "#f8b84e", "#ffffff"]
    });
    window.setTimeout(() => setFireworks(false), 6500);
  };

  const blowCandles = () => {
    setBalloons(true);
    celebrate();
  };

  const openSurprise = () => {
    setSurprise(true);
    celebrate();
  };

  const moveChapter = direction => {
    setChapter(current => Math.min(chapterCount - 1, Math.max(0, current + direction)));
  };

  const toggleMusic = () => {
    if (musicOn) {
      if (ringtoneRef.current.timer) window.clearInterval(ringtoneRef.current.timer);
      if (ringtoneRef.current.context && ringtoneRef.current.context.state !== "closed") {
        ringtoneRef.current.context.close();
      }
      ringtoneRef.current = { context: null, timer: null };
      setMusicOn(false);
      return;
    }

    const context = new window.AudioContext();
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 698.46, 880, 783.99, 659.25, 523.25];
    let noteIndex = 0;
    const playNote = () => {
      const start = context.currentTime;
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = notes[noteIndex % notes.length];
      volume.gain.setValueAtTime(0.0001, start);
      volume.gain.exponentialRampToValueAtTime(0.1, start + 0.035);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.44);
      noteIndex++;
    };

    playNote();
    ringtoneRef.current = { context, timer: window.setInterval(playNote, 480) };
    setMusicOn(true);
  };

  return (
    <main className="birthday-book">
      <Fireworks active={fireworks} />

      <header className="book-header">
        <div className="book-brand"><span>♥</span> a little book for {birthdayName}</div>
        <div className="music-actions">
          <button
            className="music-toggle"
            type="button"
            onClick={toggleMusic}
            title={musicOn ? "Pause birthday tune" : "Play birthday tune"}
            aria-label={musicOn ? "Pause birthday tune" : "Play birthday tune"}
          >
            {musicOn ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>
      </header>

      <div className="story-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={chapter}
            className={`story-page story-page-${chapter}`}
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            aria-labelledby="chapter-title"
          >
            {chapter === 0 && (
              <div className="welcome-layout">
                <div className="welcome-copy">
                  <div className="eyebrow"><span>✦</span> a day made for celebrating you <span>✦</span></div>
                  <h1 id="chapter-title">Happy Birthday,<br /><em>{birthdayName}</em></h1>
                  <p className="hero-sub">Today deserves to feel a little different.<br />So I made you a little something.</p>
                  <div className="tiny-note">Take your time. This is just for you ♡</div>
                </div>
                <div className="welcome-photo-wrap">
                  <div className="photo-backdrop" />
                  <figure className="welcome-photo">
                    <img
                      className="welcome-real-photo"
                      src="/kajuu-birthday-front.png"
                      alt="Kajuu celebrating her birthday"
                    />
                    <figcaption>Your favorite day</figcaption>
                  </figure>
                  <span className="photo-sticker">for you ♡</span>
                </div>
              </div>
            )}

            {chapter === 1 && (
              <div className="chapter-content cake-page">
                {balloons && <Balloons />}
                <div className="section-kicker">MAKE A WISH</div>
                <h2 id="chapter-title">A little sweetness<br /><em>for your big day.</em></h2>
                <p className="muted">Close your eyes, make a wish, and tap the cake.</p>
                <Cake3D onCelebrate={blowCandles} lit={candlesLit} />
                <button className="soft-btn" type="button" onClick={blowCandles}>
                  <span aria-hidden="true">{candlesLit ? "🌬️" : "🎂"}</span>
                  {candlesLit ? "Blow out the candles" : "Make another wish"}
                </button>
              </div>
            )}

            {chapter === 2 && (
              <div className="chapter-content memories-page">
                <div className="section-kicker">LITTLE TREASURES</div>
                <h2 id="chapter-title">The moments that<br /><em>feel like us.</em></h2>
                <p className="muted">A few little frames for all the lovely things that make you, you.</p>
                <div className="memory-grid">
                  {memories.map((memory, index) => (
                    <motion.article
                      className={`memory-card card-${index}`}
                      key={memory.title}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="memory-image">
                        {memory.image ? (
                          <img src={memory.image} alt={memory.title} />
                        ) : (
                          <div className="memory-emoji" role="img" aria-label={memory.title}>{memory.emoji}</div>
                        )}
                        <span className="image-heart">♡</span>
                      </div>
                      <div className="memory-text"><h3>{memory.title}</h3><p>{memory.caption}</p></div>
                    </motion.article>
                  ))}
                </div>
              </div>
            )}

            {chapter === 3 && (
              <div className="chapter-content letter-page">
                <div className="section-kicker">SOMETHING FROM THE HEART</div>
                <h2 id="chapter-title">A little note,<br /><em>just for you.</em></h2>
                <div className="letter-paper">
                  <div className="letter-stamp">♥</div>
                  <div className="letter-paper-kicker"><Mail size={14} /> TO MY FAVOURITE PERSON</div>
                  {letter.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
                    <p className="letter-body" key={index}>
                      {paragraph === "Stay Happy, always. 🫶🏻" ? <strong>Stay Happy, always.</strong> : paragraph}
                      {paragraph === "Stay Happy, always. 🫶🏻" ? " 🫶🏻" : ""}
                    </p>
                  ))}
                  <div className="signature">Always yours <span>♡</span></div>
                </div>
              </div>
            )}

            {chapter === 4 && (
              <div className="chapter-content surprise-page">
                <div className="surprise-orb">✧</div>
                <div className="section-kicker">ONE LAST THING...</div>
                <h2 id="chapter-title">You deserve<br /><em>all the good things.</em></h2>
                <p className="muted">There’s one more little surprise waiting just for you.</p>
                {!surprise ? (
                  <button className="primary-btn surprise-btn" type="button" onClick={openSurprise}>
                    <Gift size={18} /> Reveal your surprise
                  </button>
                ) : (
                  <motion.div className="surprise-message" initial={{ opacity: 0, scale: 0.85, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }}>
                    <div className="surprise-big">You are loved. 💗</div>
                    <p>Not just on your birthday. Not just on the good days.<br />In every little moment. Always.</p>
                    <div className="sparkle-line">✦　♡　✦　♡　✦</div>
                  </motion.div>
                )}
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <footer className="chapter-controls" aria-label="Story navigation">
        <button className="chapter-button back-button" type="button" onClick={() => moveChapter(-1)} disabled={chapter === 0} title="Previous page" aria-label="Previous page">
          <ChevronLeft size={18} aria-hidden="true" />
          <span>Back</span>
        </button>
        <div className="chapter-indicator" aria-live="polite">
          <span className="chapter-count">{chapter + 1} / {chapterCount}</span>
          <span className="chapter-label">PAGE</span>
        </div>
        {chapter < chapterCount - 1 ? (
          <button className="chapter-button next-button" type="button" onClick={() => moveChapter(1)} title="Next page" aria-label="Next page">
            <span>Next</span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        ) : (
          <button className="chapter-button next-button" type="button" onClick={celebrate} title="Celebrate" aria-label="Celebrate">
            <span>Celebrate</span>
            <PartyPopper size={17} aria-hidden="true" />
          </button>
        )}
      </footer>

    </main>
  );
}
