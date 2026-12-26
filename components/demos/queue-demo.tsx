"use client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useReducer } from "react";

type Message = { id: number; attempts: number };
type State = { next: number; online: boolean; failing: boolean; queue: Message[]; done: number; dead: Message[]; log: string };
type Action = { type: "publish" | "tick" | "online" | "failing" | "replay" };
const MAX = 3;

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "publish": return s.queue.length >= 12 ? { ...s, log: "Demo queue is full. Turn the worker on to drain it." } : { ...s, next: s.next + 1, queue: [...s.queue, { id: s.next, attempts: 0 }], log: `Order ${s.next} published.` };
    case "online": return { ...s, online: !s.online, log: s.online ? "Worker stopped. Messages wait safely in the queue." : "Worker started." };
    case "failing": return { ...s, failing: !s.failing, log: s.failing ? "Payment service recovered." : "Payment service is down. Messages will retry." };
    case "replay": return { ...s, dead: [], queue: [...s.queue, ...s.dead.map((m) => ({ ...m, attempts: 0 }))], log: "Dead letters returned to the queue." };
    case "tick": {
      const [head, ...rest] = s.queue;
      if (!head) return s;
      if (!s.failing) return { ...s, queue: rest, done: s.done + 1, log: `Order ${head.id} processed and acknowledged.` };
      const attempts = head.attempts + 1;
      return attempts >= MAX
        ? { ...s, queue: rest, dead: [...s.dead, { ...head, attempts }], log: `Order ${head.id} failed ${MAX} times and moved to the dead-letter queue.` }
        : { ...s, queue: [...rest, { ...head, attempts }], log: `Order ${head.id} failed attempt ${attempts} of ${MAX}. Requeued.` };
    }
  }
}

export function QueueDemo() {
  const [s, send] = useReducer(reducer, { next: 104, online: false, failing: false, queue: [101, 102, 103].map((id) => ({ id, attempts: 0 })), done: 0, dead: [], log: "Three orders are waiting. Start the worker to process them." });
  const busy = s.online && s.queue.length > 0;
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => send({ type: "tick" }), 1100);
    return () => clearInterval(timer);
  }, [busy]);

  const chips = (list: Message[], tone: string) => (
    <ul className="flex min-h-24 flex-wrap content-start gap-2">
      <AnimatePresence mode="popLayout">
        {list.map((m) => <motion.li layout key={m.id} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, x: 30 }} className={`rounded-lg border px-2.5 py-1 text-[.9rem] tabular-nums ${tone}`}>#{m.id}{m.attempts > 0 && <span className="text-muted"> try {m.attempts}</span>}</motion.li>)}
      </AnimatePresence>
    </ul>
  );

  return (
    <div className="panel p-5 sm:p-6">
      <h3 className="text-xl">Try it: break the consumer</h3>
      <p className="mt-2 text-muted">Stop the worker or take down its dependency, keep publishing, and watch what happens to the messages.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className="btn btn-main" onClick={() => send({ type: "publish" })}>Publish order</button>
        <button type="button" className="btn btn-line" aria-pressed={s.online} onClick={() => send({ type: "online" })}>{s.online ? "Stop worker" : "Start worker"}</button>
        <button type="button" className="btn btn-line" aria-pressed={s.failing} onClick={() => send({ type: "failing" })}>{s.failing ? "Restore payments" : "Fail payments"}</button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="rounded-xl bg-raised p-4"><h4 className="mb-3 font-semibold">Queue ({s.queue.length})</h4>{chips(s.queue, "border-hue bg-bg")}</div>
        <div className="rounded-xl bg-raised p-4"><h4 className="font-semibold">Processed</h4><p className="mt-2 text-4xl font-semibold tabular-nums text-ok">{s.done}</p><p className="text-sm text-muted">Worker {s.online ? "running" : "stopped"}</p></div>
        <div className="rounded-xl bg-raised p-4"><h4 className="mb-3 font-semibold">Dead letters ({s.dead.length})</h4>{chips(s.dead, "border-bad bg-bg")}{s.dead.length > 0 && <button type="button" className="tab !px-0 !text-ink underline underline-offset-4" onClick={() => send({ type: "replay" })}>Replay all</button>}</div>
      </div>
      <p role="status" className="mt-4 min-h-[3.2em] sm:min-h-[1.6em]">{s.log}</p>
    </div>
  );
}
