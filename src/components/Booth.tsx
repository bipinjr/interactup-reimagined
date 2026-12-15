import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff, RotateCcw, Shuffle, Square, Share2 } from "lucide-react";
import { LINKS, TOPICS } from "../data";
import { cx, ext } from "../lib";

type Phase = "idle" | "count" | "live" | "done";
type Result = {
  words: number;
  seconds: number;
  wpm: number | null;
  fillers: { word: string; n: number }[];
  fillerTotal: number;
  talkPct: number;
  longestPause: number;
  topicHit: number | null;
  score: number;
  transcript: string;
  hasTranscript: boolean;
  hasMic: boolean;
};

const LIMIT = 30;
const FILLERS = ["um", "umm", "uh", "uhh", "erm", "hmm", "like", "basically", "actually", "literally", "you know", "i mean", "kind of", "sort of", "so yeah"];
const STOP = new Set("about after again also because been before being between both could does doing during each from have having into just more most much must other over same should some such than that their them then there these they this those through under until very what when where which while who whom why will with would your yours you're should the and for are but not was were can our out own its it's is".split(" "));

type SR = { continuous: boolean; interimResults: boolean; lang: string; start(): void; stop(): void; abort(): void; onresult: ((e: any) => void) | null; onend: (() => void) | null; onerror: ((e: any) => void) | null };
function getSR(): (new () => SR) | null {
  const w = window as any;
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function countFillers(text: string) {
  const t = ` ${text.toLowerCase().replace(/[^a-z' ]+/g, " ")} `;
  return FILLERS.map((word) => ({ word, n: (t.match(new RegExp(`\\s${word}(?=\\s)`, "g")) || []).length })).filter((f) => f.n > 0);
}

function topicWords(topic: string) {
  return Array.from(new Set(topic.toLowerCase().replace(/[^a-z' ]+/g, " ").split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w))));
}

function scorePace(wpm: number) {
  if (wpm >= 120 && wpm <= 160) return 100;
  const off = wpm < 120 ? 120 - wpm : wpm - 160;
  return Math.max(0, Math.round(100 - off * 1.4));
}

export default function Booth() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(3);
  const [left, setLeft] = useState(LIMIT);
  const [live, setLive] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [supportsSR, setSupportsSR] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audio = useRef<{ ctx: AudioContext; stream: MediaStream; analyser: AnalyserNode } | null>(null);
  const rec = useRef<SR | null>(null);
  const finalText = useRef("");
  const startAt = useRef(0);
  const frames = useRef({ total: 0, silent: 0, run: 0, longest: 0 });
  const raf = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  const phaseRef = useRef<Phase>("idle");
  phaseRef.current = phase;

  useEffect(() => {
    setSupportsSR(!!getSR());
    setTopic(TOPICS[Math.floor(Math.random() * TOPICS.length)]);
    return () => teardown();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drawWave = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const g = c.getContext("2d")!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.round(w * dpr)) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    const a = audio.current?.analyser;
    const bars = Math.floor(w / 6);
    let rms = 0;
    let data: Uint8Array<ArrayBuffer> | null = null;
    if (a) {
      data = new Uint8Array(a.fftSize);
      a.getByteTimeDomainData(data);
      for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; rms += v * v; }
      rms = Math.sqrt(rms / data.length);
    }
    const t = performance.now() / 1000;
    for (let i = 0; i < bars; i++) {
      let amp: number;
      if (data) {
        const idx = Math.floor((i / bars) * data.length);
        amp = Math.abs(data[idx] - 128) / 128;
        amp = Math.min(1, amp * 3 + rms * 2);
      } else {
        amp = 0.06 + 0.04 * Math.sin(t * 2 + i * 0.35);
      }
      const bh = Math.max(2, amp * h * 0.9);
      const x = i * 6 + 1;
      const hot = phaseRef.current === "live";
      g.fillStyle = hot ? `rgba(255,${Math.round(170 + 60 * amp)},61,${0.45 + amp * 0.55})` : "rgba(161,151,138,0.35)";
      g.fillRect(x, (h - bh) / 2, 3, bh);
    }
    if (phaseRef.current === "live" && a) {
      const f = frames.current;
      f.total++;
      if (rms < 0.02) { f.silent++; f.run++; f.longest = Math.max(f.longest, f.run); } else f.run = 0;
    }
    raf.current = requestAnimationFrame(drawWave);
  }, []);

  useEffect(() => {
    raf.current = requestAnimationFrame(drawWave);
    return () => cancelAnimationFrame(raf.current);
  }, [drawWave]);

  function teardown() {
    window.clearInterval(timer.current);
    try { rec.current?.abort(); } catch { /* ignore */ }
    rec.current = null;
    audio.current?.stream.getTracks().forEach((t) => t.stop());
    audio.current?.ctx.close().catch(() => {});
    audio.current = null;
  }

  function shuffle() {
    let next = topic;
    while (next === topic) next = TOPICS[Math.floor(Math.random() * TOPICS.length)];
    setTopic(next);
  }

  async function start() {
    setResult(null);
    setNotice(null);
    setLive("");
    finalText.current = "";
    frames.current = { total: 0, silent: 0, run: 0, longest: 0 };
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const ctx = new AudioContext();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      ctx.createMediaStreamSource(stream).connect(analyser);
      audio.current = { ctx, stream, analyser };
    } catch {
      setNotice("No microphone access, so this round is a silent drill: the timer and topic still work. Allow the mic in your browser to get a full diagnostic.");
    }
    setPhase("count");
    setCount(3);
    let n = 3;
    timer.current = window.setInterval(() => {
      n--;
      if (n > 0) setCount(n);
      else { window.clearInterval(timer.current); goLive(); }
    }, 800);
  }

  function goLive() {
    setPhase("live");
    setLeft(LIMIT);
    startAt.current = performance.now();
    const SRc = getSR();
    if (SRc && audio.current) {
      const r = new SRc();
      r.continuous = true;
      r.interimResults = true;
      r.lang = "en-IN";
      r.onresult = (e: any) => {
        let interim = "";
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const txt = e.results[i][0].transcript;
          if (e.results[i].isFinal) finalText.current += " " + txt;
          else interim += " " + txt;
        }
        setLive((finalText.current + " " + interim).trim());
      };
      r.onend = () => { if (phaseRef.current === "live") { try { r.start(); } catch { /* ignore */ } } };
      r.onerror = (e: any) => { if (e?.error === "not-allowed") setNotice("Your browser blocked speech recognition. Talk time and pauses are still measured."); };
      try { r.start(); rec.current = r; } catch { /* ignore */ }
    }
    timer.current = window.setInterval(() => {
      const s = LIMIT - Math.floor((performance.now() - startAt.current) / 1000);
      setLeft(Math.max(0, s));
      if (s <= 0) finish();
    }, 200);
  }

  function finish() {
    window.clearInterval(timer.current);
    const seconds = Math.min(LIMIT, Math.max(1, (performance.now() - startAt.current) / 1000));
    const hasMic = !!audio.current;
    const hasTranscript = !!rec.current;
    setPhase("done");
    // Give the recogniser a beat to flush its last phrase.
    window.setTimeout(() => {
      teardown();
      const transcript = finalText.current.trim() || (document.getElementById("booth-live")?.textContent ?? "").trim();
      const words = transcript ? transcript.split(/\s+/).length : 0;
      const fillers = countFillers(transcript);
      const fillerTotal = fillers.reduce((s, f) => s + f.n, 0);
      const f = frames.current;
      const talkPct = hasMic && f.total ? Math.round(100 * (1 - f.silent / f.total)) : 0;
      const longestPause = hasMic ? Math.round((f.longest / 60) * 10) / 10 : 0;
      const wpm = hasTranscript && words ? Math.round(words / (seconds / 60)) : null;
      const tw = topicWords(topic);
      const said = new Set(transcript.toLowerCase().replace(/[^a-z' ]+/g, " ").split(/\s+/));
      const topicHit = hasTranscript && tw.length ? Math.round((100 * tw.filter((w) => said.has(w)).length) / tw.length) : null;
      const flow = Math.min(100, Math.round((talkPct / 80) * 100));
      let score = flow;
      if (wpm !== null) {
        const fillerScore = Math.max(0, Math.round(100 - (fillerTotal / (seconds / 60)) * 12));
        score = Math.round(0.35 * scorePace(wpm) + 0.35 * fillerScore + 0.3 * flow);
      }
      setResult({ words, seconds: Math.round(seconds), wpm, fillers, fillerTotal, talkPct, longestPause, topicHit, score: hasMic ? score : 0, transcript, hasTranscript, hasMic });
    }, hasTranscript ? 700 : 0);
  }

  const tips = (r: Result) => {
    const out: string[] = [];
    if (!r.hasMic) return ["Allow the microphone and take the stage again for a full diagnostic.", "Even silent drills help: plan an opening line, one example and a closing line in your head."];
    if (r.wpm !== null) {
      if (r.wpm < 110) out.push(`You spoke at ${r.wpm} words a minute. Aim for 120–160: lead with your point, then add one example.`);
      else if (r.wpm > 170) out.push(`At ${r.wpm} words a minute you're racing. Pause after each idea so it lands.`);
      else out.push(`${r.wpm} words a minute is a comfortable, confident pace.`);
    }
    if (r.fillerTotal > 2) out.push(`${r.fillerTotal} fillers crept in. Swap each "um" for a one-beat silent pause.`);
    else if (r.hasTranscript) out.push("Very few fillers. Clean delivery.");
    if (r.longestPause > 4) out.push(`Your longest silence was ${r.longestPause}s. Keep a fallback line ready: "Here's why that matters…"`);
    if (r.topicHit !== null && r.topicHit < 30) out.push("You drifted from the topic. Repeat a key word from the prompt in your first sentence.");
    return out.slice(0, 3);
  };

  const shareText = result && result.hasMic
    ? `I just took the 30-second stage at InteractUp and scored ${result.score}/100${result.wpm ? ` at ${result.wpm} WPM` : ""}. Your turn:`
    : "";

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-2">
      <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* Stage side */}
        <div className="relative flex min-h-[460px] flex-col justify-between p-6 sm:p-9">
          <div className="flex items-center justify-between gap-3">
            <span className="label flex items-center gap-2 text-dim">
              <span className={cx("inline-block size-2 rounded-full", phase === "live" ? "bg-curtain animate-blink" : "bg-dim-2")} />
              {phase === "live" ? "On air" : phase === "count" ? "Stand by" : "Mic ready"}
            </span>
            <span className="label text-dim">Your impromptu topic</span>
          </div>

          <div className="my-8">
            <p className="display text-[clamp(1.6rem,3.6vw,2.6rem)] leading-[1.08] text-paper">
              <span className="text-spot">“</span>{topic}<span className="text-spot">”</span>
            </p>
            {phase === "idle" && (
              <button onClick={shuffle} className="mt-4 inline-flex items-center gap-2 rounded-full px-1 text-sm text-dim transition hover:text-spot">
                <Shuffle className="size-4" aria-hidden /> Give me another topic
              </button>
            )}
          </div>

          <div>
            <canvas ref={canvasRef} aria-hidden="true" className="h-24 w-full" />
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {(phase === "idle" || phase === "done") && (
                <button onClick={start} className="group inline-flex items-center gap-3 rounded-full bg-spot px-6 py-3.5 font-medium text-ink transition hover:bg-spot-2 active:scale-[.98]">
                  {phase === "done" ? <RotateCcw className="size-5" aria-hidden /> : <Mic className="size-5" aria-hidden />}
                  {phase === "done" ? "Take the stage again" : "Start my 30 seconds"}
                </button>
              )}
              {phase === "live" && (
                <button onClick={finish} className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 font-medium text-paper transition hover:border-spot hover:text-spot">
                  <Square className="size-4" aria-hidden /> Finish early
                </button>
              )}
              <div className="ml-auto flex items-baseline gap-1 font-mono tabular-nums" aria-live="polite" aria-atomic="true">
                {phase === "count" ? (
                  <span className="text-5xl text-spot">{count}</span>
                ) : (
                  <>
                    <span className={cx("text-5xl", phase === "live" && left <= 5 ? "text-curtain" : "text-paper")}>{phase === "live" ? left : LIMIT}</span>
                    <span className="text-dim">s</span>
                  </>
                )}
              </div>
            </div>
            {notice && <p className="mt-4 flex gap-2 text-sm text-spot-2"><MicOff className="mt-0.5 size-4 shrink-0" aria-hidden />{notice}</p>}
            {!supportsSR && phase === "idle" && !notice && (
              <p className="mt-4 text-sm text-dim">Live transcript, pace and filler counts need Chrome or Edge. In this browser you still get talk time and pauses.</p>
            )}
          </div>
        </div>

        {/* Scorecard side */}
        <div className="relative border-t border-white/10 bg-paper p-6 text-ink sm:p-9 lg:border-t-0 lg:border-l on-paper">
          {phase !== "done" || !result ? (
            <div className="flex h-full flex-col">
              <span className="label text-dim-2">Live transcript</span>
              <p id="booth-live" className="mt-4 min-h-[8rem] flex-1 font-display text-xl leading-snug text-ink/80">
                {live || (
                  <span className="text-ink/40">
                    {phase === "live" ? "Listening…" : "Press start, read your topic, and talk. Your words appear here as you speak."}
                  </span>
                )}
              </p>
              <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
                {["Pace (words/min)", "Filler words", "Talk time", "Topic focus"].map((m) => (
                  <li key={m} className="rounded-2xl border border-ink/10 px-4 py-3">
                    <span className="block font-mono text-2xl text-ink/25">--</span>
                    <span className="text-ink/60">{m}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-ink/50">Nothing is recorded or saved. In Chrome and Edge, the browser's own speech service makes the transcript.</p>
            </div>
          ) : (
            <div className="flex h-full flex-col">
              <span className="label text-dim-2">Your speaking diagnostic</span>
              <div className="mt-3 flex items-end gap-3">
                <span className="display text-[5.5rem] leading-none tabular-nums">{result.hasMic ? result.score : "—"}</span>
                <span className="mb-3 text-ink/50">/ 100</span>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <Metric value={result.wpm ?? "n/a"} label="Pace (words/min)" good={result.wpm !== null && result.wpm >= 120 && result.wpm <= 160} />
                <Metric value={result.hasTranscript ? result.fillerTotal : "n/a"} label="Filler words" good={result.hasTranscript && result.fillerTotal <= 2} />
                <Metric value={result.hasMic ? `${result.talkPct}%` : "n/a"} label="Talk time" good={result.talkPct >= 75} />
                <Metric value={result.topicHit !== null ? `${result.topicHit}%` : "n/a"} label="Topic words used" good={(result.topicHit ?? 0) >= 40} />
              </ul>
              {result.fillers.length > 0 && (
                <p className="mt-4 text-sm text-ink/70">
                  Fillers heard: {result.fillers.map((f) => `“${f.word}” ×${f.n}`).join(", ")}
                </p>
              )}
              <ul className="mt-5 space-y-2 text-[15px] leading-snug">
                {tips(result).map((t) => (
                  <li key={t} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-curtain" />{t}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                {result.hasMic && (
                  <a {...ext} href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${window.location.origin}/#booth`)}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition hover:bg-curtain">
                    <Share2 className="size-4" aria-hidden /> Share my score
                  </a>
                )}
                <a {...ext} href={LINKS.whatsappBooth} className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-sm font-medium transition hover:border-ink">
                  Practise live with peers
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({ value, label, good }: { value: string | number; label: string; good: boolean }) {
  return (
    <li className={cx("rounded-2xl border px-4 py-3", good ? "border-ink/80 bg-ink text-paper" : "border-ink/10")}>
      <span className="block font-mono text-2xl tabular-nums">{value}</span>
      <span className={good ? "text-paper/70" : "text-ink/60"}>{label}</span>
    </li>
  );
}
