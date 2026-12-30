"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Fredoka, Caveat } from "next/font/google";

const body = Fredoka({ subsets: ["latin"] });
const hand = Caveat({ subsets: ["latin"] });

/* ========= CHANGE THESE ========= */
const NAME = "My Love";
const FROM = "Your favourite idiot";
const WISH =
  "Happy birthday! You make ordinary days fun. I hope this year gives you everything you want, and lots of food you don't have to share.";
const PHOTOS = [
  { src: "/photos/1.jpg", caption: "Cutest human alive" },
  { src: "/photos/2.jpg", caption: "You, pretending you're not hungry" },
  { src: "/photos/3.jpg", caption: "Us being too cute" },
];
const MEMORIES = [
  { title: "The day we met", text: "I acted cool. It did not work." },
  { title: "Our first date", text: "You smiled and I forgot how to talk." },
  { title: "Our first fight", text: "You were right. I'm only saying it once." },
];
/* ================================ */

type Memory = { title: string; text: string };

const NO_TEXTS = ["No", "Are you sure?", "Think again", "Wrong button!", "Too slow", "Just say yes"];

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [added, setAdded] = useState<Memory[]>([]);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [blown, setBlown] = useState(false);

  useEffect(() => {
    try {
      setAdded(JSON.parse(localStorage.getItem("memories") || "[]"));
    } catch {}
  }, []);

  const save = (list: Memory[]) => {
    setAdded(list);
    try {
      localStorage.setItem("memories", JSON.stringify(list));
    } catch {}
  };

  const addMemory = () => {
    if (!title.trim() || !text.trim()) return;
    save([...added, { title, text }]);
    setTitle("");
    setText("");
  };

  const runAway = () => {
    setNoCount((c) => c + 1);
    setNoPos({ x: Math.random() * 200 - 100, y: Math.random() * 160 - 80 });
  };

  return (
    <main className={body.className}>
      <style>{css}</style>

      {["🎈", "💖", "🎂", "✨", "🎈", "🐼", "💖", "🎉"].map((e, i) => (
        <span key={i} className="float" style={{ left: `${i * 12 + 4}%`, animationDelay: `${i * 1.3}s` }}>
          {e}
        </span>
      ))}

      {!opened ? (
        <section className="screen">
          <div className="gift">🎁</div>
          <h1>Hey {NAME}, do you want your surprise?</h1>
          <div className="row">
            <button style={{ transform: `scale(${1 + Math.min(noCount, 6) * 0.1})` }} onClick={() => setOpened(true)}>
              Yes!
            </button>
            <button
              className="ghost"
              style={{ transform: `translate(${noPos.x}px, ${noPos.y}px)` }}
              onMouseEnter={runAway}
              onClick={runAway}
            >
              {NO_TEXTS[noCount % NO_TEXTS.length]}
            </button>
          </div>
        </section>
      ) : (
        <>
          {Array.from({ length: 50 }, (_, i) => (
            <i
              key={i}
              className="confetti"
              style={{
                left: `${(i * 37) % 100}%`,
                background: ["#ffd23f", "#ff5d8f", "#4cc9f0", "#fff"][i % 4],
                animationDelay: `${(i % 10) * 0.2}s`,
              }}
            />
          ))}

          <section className="screen">
            <h1 className="wiggle">Happy Birthday, {NAME}! 🥳</h1>
            <p>Warning: this website contains 100% cheesy content.</p>
          </section>

          <section>
            <h2>Evidence that you're adorable</h2>
            <div className="grid">
              {PHOTOS.map((p, i) => (
                <figure key={p.src} style={{ "--tilt": `${i % 2 ? 4 : -4}deg` } as CSSProperties}>
                  <img src={p.src} alt={p.caption} />
                  <figcaption className={hand.className}>{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section>
            <h2>Our memories</h2>
            {[...MEMORIES, ...added].map((m, i) => (
              <article key={i} className={i % 2 ? "right" : "left"}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                {i >= MEMORIES.length && (
                  <button className="ghost" onClick={() => save(added.filter((_, j) => j !== i - MEMORIES.length))}>
                    Remove
                  </button>
                )}
              </article>
            ))}
            <div className="form">
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Memory title" />
              <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="What happened?" />
              <button onClick={addMemory}>Add memory</button>
            </div>
          </section>

          <section className="screen">
            <h2>{blown ? "Your wish is on its way ✨" : "Make a wish, then tap the cake"}</h2>
            <button className="cake" onClick={() => setBlown(true)} aria-label="Blow out the candle">
              {!blown && <span className="flame">🔥</span>}
              <span>🎂</span>
            </button>
            {blown && (
              <div className={`letter ${hand.className}`}>
                <p>{WISH}</p>
                <p>Love, {FROM} 💕</p>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

const css = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#3b1150;color:#fff;overflow-x:hidden}
section{position:relative;z-index:1;max-width:900px;margin:0 auto;padding:60px 20px;text-align:center}
.screen{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px}
h1{font-size:clamp(2rem,7vw,4.5rem)} h2{font-size:clamp(1.6rem,5vw,2.6rem);margin-bottom:30px}
button{font:inherit;font-size:1.1rem;padding:12px 28px;border:0;border-radius:40px;background:#ffd23f;color:#3b1150;cursor:pointer;transition:transform .25s}
.ghost{background:transparent;color:#fff;border:2px solid #fff}
.row{display:flex;gap:40px;align-items:center;min-height:180px}
.gift{font-size:110px;animation:bounce 1s infinite}
.wiggle{animation:wiggle 2s infinite}
.float{position:fixed;bottom:-60px;font-size:34px;opacity:.6;pointer-events:none;animation:up 11s linear infinite}
.confetti{position:fixed;top:-20px;width:9px;height:15px;animation:fall 3.5s linear forwards;pointer-events:none;z-index:2}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:30px}
figure{background:#fff;color:#3b1150;padding:12px;transform:rotate(var(--tilt));transition:transform .3s}
figure:hover{transform:rotate(0) scale(1.08)}
img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#ffc2d6}
figcaption{font-size:1.5rem;padding-top:8px}
article{background:#ff5d8f;color:#2a0a3a;border-radius:20px;padding:20px;margin-bottom:18px;max-width:520px;animation:pop .6s both}
.left{margin-right:auto}.right{margin-left:auto;background:#4cc9f0}
article button{margin-top:10px;color:#2a0a3a;border-color:#2a0a3a;font-size:.9rem;padding:4px 14px}
.form{display:grid;gap:12px;max-width:520px;margin:40px auto 0}
input,textarea{font:inherit;padding:14px;border-radius:14px;border:0;background:#fff;color:#222}
.cake{background:none;font-size:130px;position:relative;line-height:1}
.flame{position:absolute;top:-10px;left:50%;translate:-50%;font-size:40px;animation:bounce .4s infinite}
.letter{background:#fff8e7;color:#3b1150;font-size:1.8rem;padding:30px;border-radius:8px;display:grid;gap:16px;animation:pop .8s both}
@keyframes bounce{50%{transform:translateY(-14px)}}
@keyframes wiggle{25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
@keyframes up{to{transform:translateY(-115vh) rotate(360deg)}}
@keyframes fall{to{transform:translateY(110vh) rotate(720deg)}}
@keyframes pop{from{opacity:0;transform:scale(.5)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.confetti,.float{display:none}}
`;