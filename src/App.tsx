import { useMemo, useState } from "react";
import { answer, seeded, start, type Event } from "./engine";
import { strings, type Lang, type Strings } from "./strings";

export default function App({ seed = Date.now(), initialLang = "en" }: { seed?: number; initialLang?: Lang }) {
  const rng = useMemo(() => seeded(seed), [seed]);
  const [state, setState] = useState(() => start(rng));
  const [feedback, setFeedback] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [lang, setLang] = useState<Lang>(initialLang);
  const t: Strings = strings[lang];
  const q = state.current;

  function pick(choice: number) {
    const { state: next, events } = answer(state, choice, rng);
    setFeedback(message(events, t));
    setLog((l) => [...l, `${q.a} + ${q.b}: picked ${choice} (${events.join(", ")}) at level ${state.level}`]);
    setWrongPicks(events[0] === "wrong" ? [...wrongPicks, choice] : []);
    setState(next);
  }

  return (
    <main className="app" lang={lang} dir={lang === "ur" ? "rtl" : "ltr"}>
      <header>
        <h1>{t.title}</h1>
        <div className="lang" role="group" aria-label="Language">
          <button aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
          <button aria-pressed={lang === "ur"} onClick={() => setLang("ur")}>اردو</button>
        </div>
      </header>
      <section className="card">
        <div className="row">
          <span className="level">{t.level(state.level)}</span>
          <span className="score">{t.score(state.rightFirstTime, state.asked - 1)}</span>
        </div>
        {state.showPictures && (
          <div className="apples" aria-hidden="true" data-testid="pictures">
            {"🍎".repeat(q.a)} <b>+</b> {"🍎".repeat(q.b)}
          </div>
        )}
        <p className="question" dir="ltr">{q.a} + {q.b} = ?</p>
        <div className="answers" dir="ltr">
          {q.options.map((o) => (
            <button key={o} className={wrongPicks.includes(o) ? "wrong" : ""} disabled={wrongPicks.includes(o)} onClick={() => pick(o)}>
              {o}
            </button>
          ))}
        </div>
        <p className="feedback" role="status">{feedback}</p>
      </section>
      <details className="teacher">
        <summary>{t.teacher}</summary>
        <ol>{log.map((l, i) => <li key={i}>{l}</li>)}</ol>
      </details>
    </main>
  );
}

function message(events: Event[], t: Strings) {
  if (events.includes("level-up")) return `${t.right} ${t.up}`;
  if (events.includes("level-down")) return `${t.right} ${t.down}`;
  return events[0] === "right" ? t.right : t.wrong;
}
