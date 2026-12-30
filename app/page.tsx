
"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Fredoka, Caveat } from "next/font/google";

const body = Fredoka({ subsets: ["latin"] });
const hand = Caveat({ subsets: ["latin"] });

/* ==========================================
   YOUR PERSONAL LOVE STORY
========================================== */

const HER_NAME = "Fathima";
const HER_NICKNAME = "Shonneyy";
const YOUR_NAME = "Your favourite idiot";

const YEARS = "8";

const BIRTHDAY_WISH =
  "Happy Birthday, my fathiii! ❤️ You are one of the most beautiful parts of my life. I hope this new year brings you happiness, success, peace, endless smiles and everything your heart dreams about. No matter how many birthdays pass, I hope I get to celebrate many more of them with you. Keep smiling, keep shining and always remember how precious you are to me. I love you, Shonneyy! ❤️";

const OUR_STORY = [
  {
    number: "01",
    date: "Back in school",
    title: "Same school, different classrooms",
    emoji: "🏫",
    text: "We were studying in the same school. You were there in my 8th and 9th standard days too, but we were in different classrooms. Funny thing is, your best friend was also my best friend. We were so close to crossing paths, but somehow I hadn't noticed you yet.",
  },
  {
    number: "02",
    date: "The unexpected day",
    title: "One classroom changed everything",
    emoji: "🌸",
    text: "Then came 10th standard. Somehow, my classroom changed and I ended up in your classroom. It was completely unexpected. I never knew that one little change would become such a big part of my life.",
  },
  {
    number: "03",
    date: "The first moment",
    title: "That beautiful fragrance",
    emoji: "🌷",
    text: "I still remember walking into that classroom and noticing a beautiful perfume smell. Then suddenly, I saw you. Something about that moment stayed with me. Even today, I remember that little detail.",
  },
  {
    number: "04",
    date: "The next day",
    title: "I finally said those three words",
    emoji: "❤️",
    text: "I didn't want to keep my feelings hidden. So the next day, I gathered my courage and told you that I loved you. I don't know how brave I looked, but I know how nervous I was!",
  },
  {
    number: "05",
    date: "One month later",
    title: "The answer I was waiting for",
    emoji: "💌",
    text: "And then, after waiting for one whole month, you accepted my proposal. That answer became one of the sweetest moments of my life. I never knew that a school love story could become an eight-year journey.",
  },
  {
    number: "06",
    date: "Eight years later",
    title: "Still choosing each other",
    emoji: "🫶",
    text: "We have laughed, argued, misunderstood each other, fought over little things and found ways to fix things. We are not perfect, but we have our own story. Eight years later, you're still my fathiii.",
  },
];

const REASONS = [
  {
    emoji: "🥹",
    title: "Your smile",
    text: "It can change my entire mood without even trying.",
  },
  {
    emoji: "🌸",
    title: "Your little things",
    text: "The smallest things about you are the things I remember.",
  },
  {
    emoji: "😂",
    title: "Your craziness",
    text: "Life would honestly be boring without your madness.",
  },
  {
    emoji: "❤️",
    title: "Your heart",
    text: "I love the person you are, not just the things you do.",
  },
  {
    emoji: "🤗",
    title: "Our bond",
    text: "Even after disagreements, we find our way back.",
  },
  {
    emoji: "🧸",
    title: "Being my fathiii",
    text: "You don't have to do anything. Being you is enough.",
  },
];

const PHOTOS = [
  { src: "/photos/2.jpeg", caption: "My favourite girl ❤️" },
  { src: "/photos/6.jpeg", caption: "That beautiful smile 🥹" },
  { src: "/photos/3.jpeg", caption: "My forever favourite 💕" },
  { src: "/photos/1.jpeg", caption: "A little piece of happiness 🌷" },
  { src: "/photos/4.jpeg", caption: "You and your cuteness 🧸" },
  { src: "/photos/5.jpeg", caption: "Us, always and forever ✨" },
];

const QUESTIONS = [
  {
    question: "Where did our story begin?",
    options: ["College", "School", "A restaurant", "Instagram"],
    answer: "School",
    response: "Correct! Our school story became our forever story. ❤️",
  },
  {
    question: "What did I notice when I entered your classroom?",
    options: [
      "Your shoes",
      "Your bag",
      "That beautiful perfume smell",
      "Your notebook",
    ],
    answer: "That beautiful perfume smell",
    response: "You know that little detail! 🥹❤️",
  },
  {
    question: "How long did you take to accept my proposal?",
    options: ["One day", "One week", "One month", "One year"],
    answer: "One month",
    response: "One whole month of waiting! Worth it though. 😂💕",
  },
];

type Memory = {
  title: string;
  text: string;
};

const CONFETTI = Array.from({ length: 90 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i % 15) * 0.13}s`,
  color: ["#ff5d9e", "#ffd23f", "#fff", "#bd8aff", "#4cc9f0"][i % 5],
}));

export default function Home() {
  const [started, setStarted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const [photo, setPhoto] = useState<number | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [cakeBlown, setCakeBlown] = useState(false);

  const [added, setAdded] = useState<Memory[]>([]);
  const [memoryTitle, setMemoryTitle] = useState("");
  const [memoryText, setMemoryText] = useState("");

  const [questionIndex, setQuestionIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizResult, setQuizResult] = useState("");
  const [score, setScore] = useState(0);

  const [hearts, setHearts] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [showFinal, setShowFinal] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("shonna-memories");
      setAdded(saved ? JSON.parse(saved) : []);
    } catch {
      setAdded([]);
    }

    const handleScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (photo === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPhoto(null);

      if (event.key === "ArrowRight") {
        setPhoto((p) => p === null ? 0 : (p + 1) % PHOTOS.length);
      }

      if (event.key === "ArrowLeft") {
        setPhoto((p) => p === null ? 0 : (p - 1 + PHOTOS.length) % PHOTOS.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [photo]);

  const saveMemories = (memories: Memory[]) => {
    setAdded(memories);

    try {
      localStorage.setItem("shonna-memories", JSON.stringify(memories));
    } catch {}
  };

  const addMemory = () => {
    if (!memoryTitle.trim() || !memoryText.trim()) return;

    saveMemories([
      ...added,
      {
        title: memoryTitle.trim(),
        text: memoryText.trim(),
      },
    ]);

    setMemoryTitle("");
    setMemoryText("");
  };

  const runAway = () => {
    setNoCount((n) => n + 1);

    setNoPosition({
      x: Math.random() * 180 - 90,
      y: Math.random() * 140 - 70,
    });
  };

  const sendLove = () => {
    const id = Date.now() + Math.random();

    setHearts((old) => [...old, id]);

    window.setTimeout(() => {
      setHearts((old) => old.filter((heart) => heart !== id));
    }, 2200);
  };

  const currentQuestion = QUESTIONS[questionIndex];

  const submitAnswer = () => {
    if (!quizAnswer) return;

    const correct = quizAnswer === currentQuestion.answer;

    if (correct) setScore((s) => s + 1);

    setQuizResult(
      correct
        ? currentQuestion.response
        : `Nice try! The answer is ${currentQuestion.answer}. ❤️`
    );
  };

  const nextQuestion = () => {
    if (questionIndex === QUESTIONS.length - 1) {
      setShowFinal(true);
      return;
    }

    setQuestionIndex((i) => i + 1);
    setQuizAnswer("");
    setQuizResult("");
  };

  return (
    <main className={body.className}>
      <style>{css}</style>

      {/* SCROLL PROGRESS */}

      {started && (
        <div className="progress">
          <div style={{ width: `${progress}%` }} />
        </div>
      )}

      {/* FLOATING BACKGROUND */}

      <div className="floating-background">
        {["❤️", "✨", "🌸", "💕", "🦋", "💗", "🎀", "⭐"].map(
          (item, i) => (
            <span
              key={i}
              className="float-item"
              style={{
                left: `${i * 13}%`,
                animationDelay: `${i * 1.5}s`,
              }}
            >
              {item}
            </span>
          )
        )}
      </div>

      {/* HEART ANIMATION */}

      {hearts.map((id) => (
        <span key={id} className="heart-burst">
          ❤️
        </span>
      ))}

      {!started ? (
        /* =====================================
           OPENING SURPRISE
        ===================================== */

        <section className="opening">
          <div className="opening-stars">✦ ✧ ✦ ✧ ✦</div>

          <span className="top-label">
            A SPECIAL SURPRISE FOR SOMEONE SPECIAL
          </span>

          <div className="gift-container">
            <div className="gift-glow" />
            <div className="gift-box">🎁</div>
            <span className="gift-sparkle">✨</span>
          </div>

          <p className="eyebrow">HEY, MY BEAUTIFUL SHONNA...</p>

          <h1>
            This little world
            <br />
            is <span className="gradient">only for you.</span>
          </h1>

          <p className="opening-description">
            Eight years of memories, thousands of smiles,
            a few fights, endless love...
            <br />
            And one very special girl.
          </p>

          <div className="opening-buttons">
            <button className="primary-btn" onClick={() => setStarted(true)}>
              Open your surprise 💖
            </button>

            <button
              className="no-btn"
              onMouseEnter={runAway}
              onClick={runAway}
              style={{
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
              }}
            >
              {[
                "No 🙈",
                "Are you sure?",
                "Think again 😂",
                "Wrong button!",
                "Not possible!",
                "Say yes, Shonna!",
              ][noCount % 6]}
            </button>
          </div>

          <p className="opening-footer">
            Made with all my heart, just for you. ♡
          </p>
        </section>
      ) : (
        <>
          {/* CONFETTI */}

          {CONFETTI.map((item, i) => (
            <i
              key={i}
              className="confetti"
              style={{
                left: item.left,
                background: item.color,
                animationDelay: item.delay,
              }}
            />
          ))}

          {/* =====================================
             HERO
          ===================================== */}

          <section className="hero">
            <div className="hero-stars">✨ 🎀 ✨</div>

            <p className="eyebrow">THE WORLD IS A LITTLE MORE BEAUTIFUL TODAY</p>

            <h1 className="hero-title">
              Happy Birthday,
              <br />
              <span className="gradient">fathiii</span>
            </h1>

            <div className="hero-cake">🎂</div>

            <h2>My Fathima. My Shonney. My favourite person.</h2>

            <p className="hero-description">
              This isn't just a birthday website.
              <br />
              It's a little journey through our eight years.
            </p>

            {/* OUR MEMORY VIDEO — DISPLAYED IN A HERO VIDEO PANEL */}
            <div className="memory-video-board">
              <div className="memory-video-heading">
                <span className="video-live-dot" />
                <span>A LITTLE VIDEO, JUST FOR YOU</span>
                <span className="video-heading-heart">♥</span>
              </div>

              <video
                className="memory-video"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src="/memories1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <p className="memory-video-caption">
                A few moments, a thousand memories. ❤️
              </p>
            </div>

            <a href="#eight-years" className="scroll-link">
              Discover our story ↓
            </a>

            <div className="hero-bottom">
              A LOVE STORY THAT STARTED IN SCHOOL ❤️
            </div>
          </section>

          {/* =====================================
             EIGHT YEARS
          ===================================== */}

          <section className="section eight-years" id="eight-years">
            <p className="section-label">CHAPTER 01 — OUR LITTLE FOREVER</p>

            <div className="eight-number">
              <span>8</span>
              <span className="number-heart">♥</span>
            </div>

            <h2>Eight years of us.</h2>

            <p className="story-description">
              Eight years ago, I was just a 15-year-old boy.
              I had no idea that a girl from my school would
              become one of the most important people in my life.
            </p>

            <div className="stat-grid">
              <div>
                <strong>8</strong>
                <span>Beautiful years</span>
              </div>

              <div>
                <strong>1</strong>
                <span>Special girl</span>
              </div>

              <div>
                <strong>∞</strong>
                <span>Memories to make</span>
              </div>
            </div>

            <p className="handwritten">
              And I would still choose you, fathii. ❤️
            </p>
          </section>

          {/* =====================================
             THE SCHOOL LOVE STORY
          ===================================== */}

          <section className="section story-section">
            <p className="section-label">CHAPTER 02 — WHERE IT ALL BEGAN</p>

            <h2>Our story started in a classroom... 🏫</h2>

            <p className="story-description">
              Sometimes the smallest unexpected things create
              the biggest stories. This is ours.
            </p>

            <div className="story-timeline">
              {OUR_STORY.map((item, i) => (
                <article
                  className={`story-item ${i % 2 ? "story-right" : "story-left"}`}
                  key={item.number}
                >
                  <div className="story-icon">{item.emoji}</div>

                  <span className="story-date">
                    {item.date} · {item.number}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <div className="story-ending">
              <span>🥹</span>
              <h3>And that is how my favourite story began.</h3>

              <p className={hand.className}>
                From one classroom to eight beautiful years.
              </p>
            </div>
          </section>

          {/* =====================================
             PHOTO GALLERY
          ===================================== */}

          <section className="section gallery-section" id="gallery">
            <p className="section-label">CHAPTER 03 — LITTLE MEMORIES</p>

            <h2>My favourite person, in every picture 📸</h2>

            <p className="story-description">
              Every picture has a story.
              Every smile has a memory.
            </p>

            <div className="photo-grid">
              {PHOTOS.map((item, i) => (
                <figure
                  key={item.src}
                  style={
                    {
                      "--tilt": `${i % 2 ? 3 : -3}deg`,
                      "--delay": `${i * 0.1}s`,
                    } as CSSProperties
                  }
                  onClick={() => setPhoto(i)}
                >
                  <img src={item.src} alt={item.caption} />

                  <figcaption className={hand.className}>
                    {item.caption}
                  </figcaption>

                  <span className="photo-decoration">♥</span>
                </figure>
              ))}
            </div>

            <p className="small-note">
              Tap the pictures to open our little gallery. ❤️
            </p>
          </section>

          {/* IMAGE VIEWER */}

          {photo !== null && (
            <div className="lightbox" onClick={() => setPhoto(null)}>
              <button className="close-lightbox">×</button>

              <img
                src={PHOTOS[photo].src}
                alt={PHOTOS[photo].caption}
                onClick={(e) => e.stopPropagation()}
              />

              <p className={hand.className}>
                {PHOTOS[photo].caption}
              </p>

              <div className="lightbox-buttons">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhoto((photo - 1 + PHOTOS.length) % PHOTOS.length);
                  }}
                >
                  ←
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhoto((photo + 1) % PHOTOS.length);
                  }}
                >
                  →
                </button>
              </div>
            </div>
          )}

          {/* =====================================
             WHY I LOVE YOU
          ===================================== */}

          <section className="section reasons-section">
            <p className="section-label">CHAPTER 04 — JUST FOR YOU</p>

            <h2>Six little reasons why you're special 💗</h2>

            <p className="story-description">
              Actually, there are a million. But let me start with six.
            </p>

            <div className="reasons-grid">
              {REASONS.map((reason, i) => (
                <article
                  key={reason.title}
                  className="reason-card"
                  style={{ animationDelay: `${i * 0.12}s` }}
                >
                  <span>{reason.emoji}</span>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </article>
              ))}
            </div>
          </section>

          {/* =====================================
             OUR UPS AND DOWNS
          ===================================== */}

          <section className="section">
            <p className="section-label">CHAPTER 05 — THE REAL US</p>

            <h2>Not a perfect story. A real one. ❤️</h2>

            <div className="real-love-card">
              <div className="real-love-icon">🫶</div>

              <p className={hand.className}>
                We fight.
              </p>

              <p className={hand.className}>
                Sometimes we misunderstand each other.
              </p>

              <p className={hand.className}>
                Sometimes our little arguments become big ones.
              </p>

              <p className={hand.className}>
                Sometimes we both need time to understand each other.
              </p>

              <div className="real-love-divider">♡ ♡ ♡</div>

              <h3>But our story doesn't end with a fight.</h3>

              <p className={hand.className}>
                We talk. We understand. We fix things.
                We learn. We grow.
              </p>

              <p className="real-love-final">
                Eight years aren't about never fighting.
                They're about learning to love each other
                through the imperfect days too.
              </p>
            </div>
          </section>

          {/* =====================================
             LITTLE LOVE QUIZ
          ===================================== */}

          <section className="section quiz-section">
            <p className="section-label">CHAPTER 06 — LET'S PLAY</p>

            <h2>How well do you remember our story? 😂</h2>

            {!showFinal ? (
              <div className="quiz-card">
                <span className="quiz-number">
                  QUESTION {questionIndex + 1} / {QUESTIONS.length}
                </span>

                <h3>{currentQuestion.question}</h3>

                <div className="quiz-options">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option}
                      className={quizAnswer === option ? "chosen" : ""}
                      onClick={() => {
                        setQuizAnswer(option);
                        setQuizResult("");
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {!quizResult ? (
                  <button
                    className="primary-btn"
                    disabled={!quizAnswer}
                    onClick={submitAnswer}
                  >
                    Check answer ❤️
                  </button>
                ) : (
                  <>
                    <p className="quiz-result">{quizResult}</p>

                    <button className="primary-btn" onClick={nextQuestion}>
                      {questionIndex === QUESTIONS.length - 1
                        ? "See my result ✨"
                        : "Next question →"}
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div className="quiz-card quiz-complete">
                <span>🏆</span>
                <h3>Our story is unforgettable!</h3>
                <p>You got {score} out of {QUESTIONS.length} correct.</p>
                <button
                  className="primary-btn"
                  onClick={() => {
                    setQuestionIndex(0);
                    setQuizAnswer("");
                    setQuizResult("");
                    setScore(0);
                    setShowFinal(false);
                  }}
                >
                  Play again ❤️
                </button>
              </div>
            )}
          </section>

          {/* =====================================
             MEMORY BOOK
          ===================================== */}

          <section className="section memories-section">
            <p className="section-label">CHAPTER 07 — OUR MEMORY BOOK</p>

            <h2>Let's keep adding to our story 📖</h2>

            <p className="story-description">
              Some memories are too precious to forget.
            </p>

            <div className="memory-list">
              {added.map((memory, i) => (
                <article key={i} className="memory-card">
                  <span>💗 MEMORY {i + 1}</span>
                  <h3>{memory.title}</h3>
                  <p>{memory.text}</p>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      saveMemories(added.filter((_, j) => j !== i))
                    }
                  >
                    Remove
                  </button>
                </article>
              ))}
            </div>

            <div className="memory-form">
              <h3>Write a new memory for us ✍️</h3>

              <input
                value={memoryTitle}
                onChange={(e) => setMemoryTitle(e.target.value)}
                placeholder="Memory title..."
              />

              <textarea
                value={memoryText}
                onChange={(e) => setMemoryText(e.target.value)}
                placeholder="Tell our story..."
              />

              <button className="primary-btn" onClick={addMemory}>
                Save this memory 💕
              </button>
            </div>
          </section>

          {/* =====================================
             LOVE LETTER
          ===================================== */}

          <section className="section letter-section">
            <p className="section-label">CHAPTER 08 — FROM MY HEART</p>

            <h2>A letter for my fathiii 💌</h2>

            <p className="story-description">
              There are things that are easier to write than say.
            </p>

            <div
              className={`envelope ${letterOpen ? "envelope-open" : ""}`}
              onClick={() => setLetterOpen(!letterOpen)}
            >
              <div className="envelope-inside">
                <div className="paper">
                  <span>To my Sharfii, ❤️</span>

                  <p className={hand.className}>
                    I still remember the boy I was when I first saw you.
                    I was just 15, and I had no idea that the girl
                    in that classroom would become such an important
                    part of my life.
                  </p>

                  <p className={hand.className}>
                    From that first moment to our eight years together,
                    we have experienced so many things.
                  </p>

                  <p className={hand.className}>
                    I know I'm not perfect. I know sometimes I make
                    mistakes, and sometimes we fight. But I want you
                    to know that what we share means so much to me.
                  </p>

                  <p className={hand.className}>
                    Thank you for being part of my journey.
                    Thank you for the memories, the smiles,
                    and all the little moments.
                  </p>

                  <p className={hand.className}>
                    Happy Birthday, my Shonney.
                    I love you! ❤️
                  </p>

                  <strong className={hand.className}>
                    Forever yours,
                    <br />
                    {YOUR_NAME}
                  </strong>
                </div>
              </div>

              <div className="envelope-cover">
                <span>💌</span>
                <p>For my fathii</p>
                <small>Tap to open ♡</small>
              </div>
            </div>

            <button
              className="primary-btn"
              onClick={() => setLetterOpen(!letterOpen)}
            >
              {letterOpen ? "Close letter" : "Read my letter ❤️"}
            </button>
          </section>

          {/* =====================================
             BIRTHDAY WISH
          ===================================== */}

          <section className="section birthday-section">
            <p className="section-label">CHAPTER 09 — YOUR SPECIAL MOMENT</p>

            <h2>
              {cakeBlown
                ? "Your wish is on its way! ✨"
                : "Make a beautiful birthday wish"}
            </h2>

            <p className="story-description">
              Close your eyes, make a wish and tap the cake.
            </p>

            <button
              className="birthday-cake"
              aria-label="Blow out birthday candles"
              onClick={() => setCakeBlown(true)}
            >
              {!cakeBlown && <span className="candle-flame">🔥</span>}
              🎂
            </button>

            {!cakeBlown && (
              <p className="small-note">
                Tap the cake to blow out your candles 🕯️
              </p>
            )}

            {cakeBlown && (
              <div className="birthday-message">
                <span>✨ A WISH JUST FOR YOU ✨</span>

                <p>{BIRTHDAY_WISH}</p>

                <h3 className={hand.className}>
                  I love you, {HER_NICKNAME}! ❤️
                </h3>
              </div>
            )}
          </section>

          {/* =====================================
             FINAL MESSAGE
          ===================================== */}

          <section className="final-section">
            <div className="final-decoration">🌸 ✨ 💗 ✨ 🌸</div>

            <p className="section-label">ONE LAST THING...</p>

            <h2>To my favourite girl,</h2>

            <h1 className={hand.className}>
              Eight years ago, I found you.
              <br />
              And I'm still grateful.
            </h1>

            <div className="final-heart">❤️</div>

            <p>
              Happy Birthday, Fathima!
              <br />
              Happy Birthday, my fathiii!
              <br />
              <br />
              From that school classroom to eight years of memories,
              from our first confession to everything we have been
              through, you will always have a special place in my heart.
            </p>

            <h3 className={hand.className}>
              Here's to our next chapter, fathiii. 🥹
            </h3>

            <button className="primary-btn" onClick={sendLove}>
              Send me a little love ❤️
            </button>

            <div className="final-signature">
              MADE WITH LOVE, JUST FOR FATHIMA
              <br />
              {YOUR_NAME}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

/* ==========================================
   ROMANTIC DESIGN & ANIMATIONS
========================================== */

const css = `
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background: #190b27;
  color: #fff;
  overflow-x: hidden;
}

button, input, textarea {
  font-family: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  z-index: 300;
  background: #ffffff15;
}

.progress div {
  height: 100%;
  background: linear-gradient(90deg,#ff5d9e,#ffd23f);
  transition: width .15s;
}

.floating-background {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.float-item {
  position: absolute;
  bottom: -50px;
  opacity: .28;
  font-size: 27px;
  animation: floatingUp 15s linear infinite;
}

.heart-burst {
  position: fixed;
  left: 50%;
  bottom: 20%;
  z-index: 400;
  pointer-events: none;
  font-size: 35px;
  animation: heartFly 2.2s ease-out forwards;
}

/* OPENING */

.opening {
  min-height: 100vh;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
  gap: 25px;
  text-align: center;
  background:
    radial-gradient(ellipse at 50% 40%, #873b9950, transparent 65%),
    transparent;
}

.opening-stars {
  color: #ffd6e9;
  letter-spacing: 15px;
  animation: sparkle 2s infinite alternate;
}

.top-label,.eyebrow,.section-label {
  font-size: .75rem;
  letter-spacing: 3px;
  font-weight: 600;
  color: #ffb7d4;
}

.gift-container {
  position: relative;
  margin: 10px 0;
}

.gift-box {
  position: relative;
  z-index: 1;
  font-size: 105px;
  animation: giftBounce 2s ease-in-out infinite;
  filter: drop-shadow(0 0 20px #ff5d9e88);
}

.gift-glow {
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: #ff5d9e;
  opacity: .15;
  filter: blur(35px);
  animation: pulseGlow 2s infinite;
}

.gift-sparkle {
  position: absolute;
  top: 0;
  right: -25px;
  font-size: 30px;
  animation: sparkle 1s infinite alternate;
}

.opening h1 {
  font-size: clamp(3rem,8vw,6rem);
  line-height: 1.15;
}

.gradient {
  background: linear-gradient(90deg,#ff8fbd,#fff0f6,#ffd23f);
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
}

.opening-description {
  color: #e5c7ee;
  line-height: 1.9;
  max-width: 560px;
}

.opening-buttons {
  min-height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 25px;
  flex-wrap: wrap;
}

.primary-btn {
  padding: 14px 27px;
  background: linear-gradient(135deg,#ff65a3,#ffa8c8);
  color: #3c1232;
  border-radius: 40px;
  font-size: 1rem;
  font-weight: 700;
  border: 0;
  box-shadow: 0 8px 30px #ff5d9e44;
  transition: .3s;
}

.primary-btn:hover {
  transform: translateY(-5px) scale(1.04);
  box-shadow: 0 15px 35px #ff5d9e77;
}

.no-btn {
  background: transparent;
  border: 1px solid #fff8;
  color: white;
  padding: 13px 25px;
  border-radius: 40px;
  transition: transform .2s;
}

.opening-footer {
  color: #bd9ac9;
  font-size: .85rem;
  margin-top: 30px;
}

/* HERO */

.hero {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  padding: 90px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 25px;
  background: radial-gradient(ellipse at center,#773d8c55,transparent 70%);
}

.hero-stars {
  font-size: 32px;
  animation: sparkle 2s infinite alternate;
}

.hero-title {
  font-size: clamp(3rem,9vw,7rem);
  line-height: 1.12;
  animation: titleEnter 1.2s both;
}

.hero-cake {
  font-size: 100px;
  animation: cakeFloat 3s infinite ease-in-out;
  filter: drop-shadow(0 0 20px #ff5d9e66);
}

.hero h2 {
  font-size: clamp(1.3rem,4vw,2rem);
  color: #ffd5e6;
}

.hero-description {
  color: #d7b7e1;
  line-height: 1.9;
}

.scroll-link {
  text-decoration: none;
  color: #fff;
  border: 1px solid #ffffff40;
  padding: 13px 25px;
  border-radius: 40px;
  transition: .3s;
}

.scroll-link:hover {
  background: #ff75a9;
  color: #29102f;
}

.hero-bottom {
  position: absolute;
  bottom: 25px;
  color: #bfa4ce;
  font-size: .7rem;
  letter-spacing: 3px;
}

/* VIDEO BOARD IN THE BIRTHDAY HERO */
.memory-video-board {
  width: min(760px, 92vw);
  margin: 12px auto 8px;
  padding: 13px;
  border: 1px solid #ffb7d455;
  border-radius: 25px;
  background: linear-gradient(145deg, #ffffff18, #ffffff08);
  box-shadow: 0 22px 65px #0005, 0 0 35px #ff5d9e20;
  backdrop-filter: blur(12px);
  animation: pop .8s both;
}

.memory-video-heading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 5px 8px 13px;
  color: #ffd3e5;
  font-size: .72rem;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.video-live-dot {
  width: 8px;
  height: 8px;
  flex: 0 0 8px;
  border-radius: 50%;
  background: #ff72a9;
  box-shadow: 0 0 12px #ff72a9;
  animation: pulseGlow 1.5s infinite;
}

.video-heading-heart {
  color: #ff8fbd;
  font-size: 1rem;
}

.memory-video {
  display: block;
  width: 100%;
  max-height: 430px;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 16px;
  background: #100719;
  box-shadow: 0 10px 30px #0005;
}

.memory-video-caption {
  padding: 12px 5px 2px;
  color: #e9c9dc;
  font-family: cursive;
  font-size: 1.25rem;
}

/* SECTIONS */

.section {
  position: relative;
  z-index: 1;
  max-width: 1000px;
  margin: auto;
  padding: 105px 25px;
  text-align: center;
}

.section h2 {
  font-size: clamp(1.8rem,5vw,3.1rem);
  margin: 20px 0;
}

.section-label {
  color: #ff9ec5;
}

.story-description {
  max-width: 650px;
  margin: 0 auto 40px;
  color: #d9c2e5;
  line-height: 1.9;
  font-size: 1.05rem;
}

.small-note {
  margin-top: 25px;
  color: #d9b5e1;
  font-size: .9rem;
}

/* EIGHT YEARS */

.eight-years {
  background: radial-gradient(circle,#773d8c30,transparent 70%);
}

.eight-number {
  position: relative;
  display: inline-block;
  margin: 20px;
}

.eight-number > span:first-child {
  font-size: clamp(9rem,25vw,17rem);
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(135deg,#ff6ca7,#ffd5e7,#ffd23f);
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  animation: numberGlow 3s infinite alternate;
}

.number-heart {
  position: absolute;
  top: 10%;
  right: -15%;
  color: #ff79ad;
  font-size: 45px;
  animation: heartbeat 1.5s infinite;
}

.stat-grid {
  max-width: 650px;
  margin: 45px auto;
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 15px;
}

.stat-grid div {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 25px 10px;
  border-radius: 20px;
  background: #ffffff0c;
  border: 1px solid #ffffff1c;
}

.stat-grid strong {
  font-size: 2.5rem;
  color: #ff9fc5;
}

.stat-grid span {
  color: #d9c2e5;
  font-size: .85rem;
}

.handwritten {
  font-family: cursive;
  font-size: 2rem;
  color: #ffb3d0;
  line-height: 1.5;
}

/* STORY TIMELINE */

.story-timeline {
  position: relative;
  max-width: 800px;
  margin: 65px auto;
}

.story-timeline::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  background: linear-gradient(#ff5d9e,#ffd23f,#a98aff);
}

.story-item {
  position: relative;
  width: 46%;
  margin-bottom: 45px;
  padding: 30px;
  text-align: left;
  border: 1px solid #ffffff25;
  border-radius: 22px;
  background: linear-gradient(135deg,#ffffff14,#ffffff06);
  transition: transform .3s,background .3s;
  box-shadow: 0 15px 40px #0002;
}

.story-item:hover {
  transform: translateY(-7px);
  background: #ff5d9e18;
}

.story-left {
  margin-right: auto;
}

.story-right {
  margin-left: auto;
}

.story-icon {
  font-size: 35px;
  margin-bottom: 15px;
}

.story-date {
  font-size: .7rem;
  letter-spacing: 2px;
  color: #ff9fc5;
  text-transform: uppercase;
}

.story-item h3 {
  color: #ffe1ee;
  font-size: 1.25rem;
  margin: 13px 0;
}

.story-item p {
  color: #d8c0e3;
  line-height: 1.8;
  font-size: .95rem;
}

.story-ending {
  margin: 70px auto 0;
}

.story-ending > span {
  font-size: 50px;
}

.story-ending h3 {
  margin: 20px 0;
  font-size: 1.5rem;
}

/* GALLERY */

.photo-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 30px;
  margin-top: 50px;
}

.photo-grid figure {
  position: relative;
  padding: 12px 12px 20px;
  background: #fff8f4;
  color: #4b2445;
  cursor: pointer;
  transform: rotate(var(--tilt));
  animation: photoEnter .8s both;
  animation-delay: var(--delay);
  box-shadow: 0 15px 35px #0004;
  transition: transform .4s,box-shadow .4s;
}

.photo-grid figure:hover {
  transform: rotate(0) translateY(-10px) scale(1.04);
  box-shadow: 0 20px 45px #ff5d9e55;
}

.photo-grid img {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  background: #ffc2d6;
}

.photo-grid figcaption {
  font-size: 1.45rem;
  padding-top: 12px;
}

.photo-decoration {
  position: absolute;
  top: 20px;
  right: 20px;
  color: #ff5d9e;
  font-size: 25px;
}

/* LIGHTBOX */

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 500;
  background: #12051af2;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 20px;
  padding: 30px;
  animation: fadeIn .3s;
}

.lightbox img {
  width: min(80vw,550px);
  max-height: 65vh;
  object-fit: contain;
  border: 8px solid white;
  border-radius: 5px;
}

.lightbox p {
  font-size: 2rem;
}

.close-lightbox {
  position: absolute;
  top: 20px;
  right: 30px;
  font-size: 35px;
  color: white;
  background: transparent;
}

.lightbox-buttons {
  display: flex;
  gap: 20px;
}

.lightbox-buttons button {
  background: #ff8fbd;
  color: #3c1232;
  border: 0;
  border-radius: 50%;
  width: 45px;
  height: 45px;
}

/* REASONS */

.reasons-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 20px;
  margin-top: 45px;
}

.reason-card {
  padding: 30px 20px;
  border: 1px solid #ffffff20;
  border-radius: 22px;
  background: #ffffff0c;
  transition: .3s;
}

.reason-card:hover {
  transform: translateY(-8px);
  background: #ff5d9e20;
}

.reason-card > span {
  font-size: 42px;
}

.reason-card h3 {
  margin: 17px 0 10px;
  color: #ffb7d3;
}

.reason-card p {
  color: #d9c2e5;
  line-height: 1.7;
  font-size: .9rem;
}

/* REAL LOVE */

.real-love-card {
  max-width: 700px;
  margin: auto;
  padding: 45px;
  border-radius: 25px;
  border: 1px solid #ffffff25;
  background: linear-gradient(145deg,#ff5d9e18,#873d9d25);
  box-shadow: 0 20px 60px #0002;
}

.real-love-icon {
  font-size: 55px;
  margin-bottom: 20px;
}

.real-love-card > p:not(.real-love-final) {
  font-family: cursive;
  font-size: 1.5rem;
  color: #ffcee1;
  margin-bottom: 12px;
}

.real-love-divider {
  color: #ff8fbd;
  margin: 25px;
  letter-spacing: 12px;
}

.real-love-card h3 {
  font-size: 1.5rem;
  margin-bottom: 20px;
}

.real-love-final {
  margin-top: 25px;
  color: #e2cce9;
  line-height: 1.9;
}

/* QUIZ */

.quiz-card {
  max-width: 600px;
  margin: 35px auto;
  padding: 35px;
  border: 1px solid #ffffff25;
  border-radius: 25px;
  background: #ffffff0d;
}

.quiz-number {
  color: #ff9fc5;
  font-size: .8rem;
  letter-spacing: 2px;
}

.quiz-card h3 {
  margin: 25px 0;
  font-size: 1.4rem;
}

.quiz-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 13px;
  margin-bottom: 25px;
}

.quiz-options button {
  background: #ffffff12;
  color: white;
  border: 1px solid #ffffff25;
  border-radius: 13px;
}

.quiz-options button.chosen {
  background: #ff8fbd;
  color: #35102f;
}

.quiz-result {
  margin: 20px 0;
  color: #ffd23f;
  line-height: 1.7;
}

.quiz-complete > span {
  font-size: 55px;
}

/* MEMORY BOOK */

.memory-list {
  display: grid;
  gap: 15px;
  max-width: 650px;
  margin: auto;
}

.memory-card {
  padding: 25px;
  text-align: left;
  background: linear-gradient(135deg,#ff8fbd,#ffc5da);
  color: #421c38;
  border-radius: 17px;
  animation: pop .4s both;
}

.memory-card > span {
  font-size: .7rem;
  letter-spacing: 2px;
}

.memory-card h3 {
  margin: 12px 0;
}

.memory-card p {
  line-height: 1.7;
}

.remove-btn {
  background: #421c38;
  color: white;
  padding: 7px 15px;
  margin-top: 15px;
  font-size: .8rem;
}

.memory-form {
  display: grid;
  gap: 15px;
  max-width: 550px;
  margin: 45px auto;
  padding: 30px;
  border: 1px solid #ffffff22;
  border-radius: 20px;
  background: #ffffff0c;
}

.memory-form input,
.memory-form textarea {
  width: 100%;
  padding: 15px;
  background: #fff8fc;
  color: #32152f;
  border: 0;
  border-radius: 12px;
  font-size: 1rem;
  outline: none;
}

.memory-form textarea {
  min-height: 120px;
  resize: vertical;
}

/* ENVELOPE */

.envelope {
  position: relative;
  width: min(340px,85vw);
  height: 230px;
  margin: 65px auto 40px;
  perspective: 1000px;
  cursor: pointer;
}

.envelope-inside {
  position: absolute;
  inset: 0;
  overflow: visible;
  background: #f5a0bf;
  border-radius: 8px;
}

.paper {
  position: absolute;
  left: 5%;
  top: 8%;
  width: 90%;
  min-height: 200px;
  padding: 18px;
  background: #fff8e9;
  color: #46213d;
  text-align: left;
  transition: transform 1s ease;
  display: flex;
  flex-direction: column;
  gap: 13px;
  font-size: .9rem;
  line-height: 1.5;
}

.paper p {
  font-size: 1rem;
}

.paper strong {
  font-size: 1.5rem;
  color: #e14e8d;
}

.envelope-cover {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border-radius: 8px;
  background: linear-gradient(135deg,#ffb1cf,#f45b9b);
  transition: opacity .7s;
  box-shadow: 0 20px 50px #0003;
}

.envelope-cover span {
  font-size: 65px;
}

.envelope-cover p {
  font-size: 1.4rem;
  color: #501f3c;
  font-weight: bold;
}

.envelope-cover small {
  color: #5e284a;
}

.envelope-open .paper {
  transform: translateY(-210px);
}

.envelope-open .envelope-cover {
  opacity: .08;
  pointer-events: none;
}

/* BIRTHDAY CAKE */

.birthday-cake {
  position: relative;
  margin: 30px;
  font-size: 135px;
  padding: 15px;
  background: transparent;
  animation: cakeFloat 3s infinite ease-in-out;
}

.candle-flame {
  position: absolute;
  left: 50%;
  top: -5px;
  transform: translateX(-50%);
  font-size: 42px;
  animation: flame .4s infinite alternate;
}

.birthday-message {
  max-width: 700px;
  margin: 30px auto;
  padding: 35px;
  background: #fff8e9;
  color: #3c163c;
  border-radius: 20px;
  line-height: 1.9;
  animation: pop .7s both;
  box-shadow: 0 20px 60px #0003;
}

.birthday-message > span {
  color: #e54d91;
  font-size: .8rem;
  letter-spacing: 2px;
  font-weight: bold;
}

.birthday-message p {
  margin: 20px 0;
}

.birthday-message h3 {
  color: #e14e8d;
  font-size: 2.2rem;
}

/* FINAL */

.final-section {
  position: relative;
  z-index: 1;
  min-height: 90vh;
  padding: 110px 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 30px;
  text-align: center;
  background: radial-gradient(circle,#773d8c40,transparent 70%);
}

.final-decoration {
  font-size: 35px;
  animation: sparkle 2s infinite alternate;
}

.final-section h2 {
  font-size: 1.8rem;
}

.final-section h1 {
  font-size: clamp(3rem,8vw,6rem);
  color: #ffb3d1;
  line-height: 1.2;
}

.final-section p {
  max-width: 650px;
  color: #dfc9e8;
  line-height: 2;
}

.final-heart {
  font-size: 55px;
  animation: heartbeat 1.5s infinite;
}

.final-section h3 {
  font-size: 2rem;
  color: #ffb3d1;
}

.final-signature {
  margin-top: 70px;
  line-height: 2;
  font-size: .75rem;
  letter-spacing: 3px;
  color: #c4a2d0;
}

/* CONFETTI */

.confetti {
  position: fixed;
  top: -20px;
  width: 9px;
  height: 14px;
  z-index: 10;
  pointer-events: none;
  animation: confettiFall 5s linear forwards;
}

/* ANIMATIONS */

@keyframes giftBounce {
  0%,100% { transform: translateY(0) rotate(-5deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

@keyframes cakeFloat {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-18px); }
}

@keyframes sparkle {
  from { opacity: .5; transform: scale(.9); }
  to { opacity: 1; transform: scale(1.1); }
}

@keyframes pulseGlow {
  0%,100% { transform: scale(.8); opacity: .1; }
  50% { transform: scale(1.3); opacity: .3; }
}

@keyframes floatingUp {
  from { transform: translateY(0) rotate(0); }
  to { transform: translateY(-120vh) rotate(360deg); }
}

@keyframes heartbeat {
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

@keyframes titleEnter {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes photoEnter {
  from { opacity: 0; transform: translateY(30px) rotate(var(--tilt)); }
  to { opacity: 1; transform: translateY(0) rotate(var(--tilt)); }
}

@keyframes pop {
  from { opacity: 0; transform: scale(.7); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes flame {
  from { transform: translateX(-50%) scale(.85) rotate(-5deg); }
  to { transform: translateX(-50%) scale(1.15) rotate(5deg); }
}

@keyframes numberGlow {
  from { filter: drop-shadow(0 0 5px #ff5d9e44); }
  to { filter: drop-shadow(0 0 35px #ff5d9eaa); }
}

@keyframes confettiFall {
  to {
    transform: translateY(110vh) rotate(720deg);
    opacity: 0;
  }
}

@keyframes heartFly {
  0% {
    opacity: 1;
    transform: translate(-50%,0) scale(.5);
  }
  100% {
    opacity: 0;
    transform: translate(100px,-250px) scale(2);
  }
}

/* RESPONSIVE */

@media(max-width:700px) {
  .memory-video-board {
    width: 100%;
    padding: 9px;
    border-radius: 18px;
  }

  .memory-video-heading {
    font-size: .62rem;
    letter-spacing: 1.5px;
  }

  .memory-video {
    border-radius: 12px;
  }

  .section {
    padding: 80px 18px;
  }

  .photo-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 18px;
  }

  .photo-grid figcaption {
    font-size: 1.15rem;
  }

  .reasons-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
    gap: 12px;
  }

  .story-timeline::before {
    left: 10px;
  }

  .story-item,
  .story-left,
  .story-right {
    width: calc(100% - 35px);
    margin-left: 35px;
  }

  .stat-grid {
    gap: 8px;
  }

  .stat-grid div {
    padding: 18px 5px;
  }

  .stat-grid strong {
    font-size: 2rem;
  }

  .stat-grid span {
    font-size: .7rem;
  }

  .real-love-card {
    padding: 25px;
  }

  .quiz-options {
    grid-template-columns: 1fr;
  }

  .birthday-message {
    padding: 22px;
  }
}

@media(max-width:400px) {
  .photo-grid {
    gap: 12px;
  }

  .photo-grid figure {
    padding: 7px 7px 12px;
  }

  .photo-grid figcaption {
    font-size: 1rem;
  }

  .reasons-grid {
    grid-template-columns: 1fr;
  }

  .opening-buttons {
    flex-direction: column;
  }
}

@media(prefers-reduced-motion:reduce) {
  *,*::before,*::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }

  .float-item,.confetti {
    display: none;
  }
}
`;
