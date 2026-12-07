import { fresh, load, names, titles, visits, memory } from "./story";
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { salon } from "./salon";
import "./style.css";
const items = [
  "Café",
  "Cacau",
  "Açúcar",
  "Canela",
  "Leite",
  "Aveia",
  "Pão",
  "Queijo",
];
const colors = [
  "#502917",
  "#904526",
  "#fff6e0",
  "#ce773d",
  "#fffcf4",
  "#e6bc7a",
  "#efba68",
  "#ffcf36",
];
const empty = () => items.map(() => 0);
function Kitchen({
  leave,
  order,
  deliver,
}: {
  leave: () => void;
  order: number;
  deliver: (error: string) => void;
}) {
  const [amount, set] = useState(empty),
    [heat, heatTo] = useState(0),
    [toast, bake] = useState(0);
  const [hint, say] = useState(
    "Arraste os ingredientes até a xícara ou o prato.",
  );
  const [ready, serve] = useState(false);
  const dragging = useRef(false);
  const [coffee, cocoa, sugar, spice, milk, oat, bread, cheese] = amount;
  const volume = coffee + cocoa + milk + oat;
  function add(i: number) {
    if (ready) return;
    if (amount[i] >= 3 || ([0, 1, 4, 5].includes(i) && volume >= 5)) {
      say("Já está cheio.");
      return;
    }
    if (i === 7 && cheese >= bread) {
      say("Coloque uma fatia de pão primeiro.");
      return;
    }
    if (i === 6) bake(0);
    else if (i < 2 || i === 4 || i === 5) heatTo(0);
    set(amount.map((n, j) => n + Number(i === j)));
    say(
      items[i] +
        " · " +
        (amount[i] + 1) +
        (i < 4 ? " colher(es)" : " porção(ões)"),
    );
  }
  function drag(e: React.PointerEvent<HTMLButtonElement>, i: number) {
    if (ready || dragging.current) return;
    const b = e.currentTarget,
      x = e.clientX,
      y = e.clientY;
    b.setPointerCapture(e.pointerId);
    dragging.current = true;
    b.style.zIndex = "9";
    b.onpointermove = (p) => {
      const dx = p.clientX - x,
        dy = p.clientY - y;
      const [a, bottom] = matchMedia("(orientation: portrait)").matches
        ? [dy, -dx]
        : [dx, dy];
      b.style.transform =
        "translate(" + a + "px," + bottom + "px) rotate(-18deg)";
    };
    function clear() {
      b.style.transform = "";
      b.style.zIndex = "";
      dragging.current = false;
      b.onpointermove = null;
      b.onpointerup = null;
    }
    b.onpointercancel = clear;
    b.onpointerup = (p) => {
      const r = document
        .getElementById(i < 6 ? "cup" : "plate")!
        .getBoundingClientRect();
      clear();
      if (
        Math.hypot(p.clientX - x, p.clientY - y) < 10 ||
        (p.clientX >= r.left &&
          p.clientX <= r.right &&
          p.clientY >= r.top &&
          p.clientY <= r.bottom)
      )
        add(i);
      else say(i < 6 ? "Solte na xícara." : "Solte no prato.");
    };
  }
  function reset() {
    set(empty());
    heatTo(0);
    bake(0);
    serve(false);
    say("Bancada limpa. Experimente outra combinação.");
  }
  function finish() {
    if (!volume && !bread) {
      say("A bandeja está vazia.");
      return;
    }
    const drink = coffee
      ? cocoa
        ? "Mocha"
        : milk || oat
          ? "Café com leite"
          : "Espresso"
      : cocoa
        ? "Chocolate"
        : volume
          ? "Leite"
          : "";
    const snack = bread ? (cheese ? "Pão com queijo" : "Torrada") : "";
    const problems = [
      volume && heat < 50 ? "bebida fria" : "",
      heat > 82 ? "passou do ponto" : "",
      sugar > 1 ? "doce demais" : "",
      spice > 1 ? "canela forte" : "",
      toast > 82 ? "pão queimado" : "",
      bread && toast < 50 ? "pão pouco tostado" : "",
    ].filter(Boolean);
    say(
      [drink, snack].filter(Boolean).join(" + ") +
        " · " +
        (problems.join(", ") || "No ponto!"),
    );
    if (order >= 0) {
      const wanted = visits[order][1];
      const mismatch = amount.findIndex(
        (n, i) => n !== Number(wanted.includes(i)),
      );
      deliver(
        mismatch >= 0
          ? (amount[mismatch] ? "Sobrou " : "Faltou ") +
              items[mismatch].toLowerCase() +
              "."
          : problems.join(", "),
      );
      return;
    }
    serve(true);
  }
  return (
    <section>
      <header>
        <button onClick={leave}>‹ Salão</button>
        <strong>{order < 0 ? "Bancada da Helena" : ticket(order)}</strong>
        <button onClick={reset}>Limpar</button>
      </header>
      <div className="shelf">
        {items.map((name, i) => (
          <button
            key={name}
            aria-label={name}
            onPointerDown={(e) => drag(e, i)}
            onClick={(e) => {
              if (!e.detail) add(i);
            }}
          >
            <span style={{ background: colors[i] }}>
              {i === 6
                ? "🍞"
                : i === 7
                  ? "🧀"
                  : i === 5
                    ? "🌾"
                    : i === 4
                      ? "🥛"
                      : " "}
            </span>
            {name}
            {amount[i] ? " ×" + amount[i] : ""}
          </button>
        ))}
      </div>
      <div className="station">
        <div id="cup">
          <div className="mug">
            <div
              style={{
                height: volume * 17 + "%",
                background:
                  coffee || cocoa
                    ? milk || oat
                      ? "#c38249"
                      : "#562d1c"
                    : "#fff6d7",
              }}
            >
              {spice ? "∴ ∵ ∴" : ""}
            </div>
          </div>
          <Hold
            title="Extrair / aquecer"
            value={heat}
            change={heatTo}
            disabled={!volume || ready}
          />
        </div>
        <div id="plate">
          <div className="dish">
            {Array.from({ length: bread }, (_, i) => (
              <span
                key={i}
                style={{ filter: "brightness(" + (1.2 - toast * 0.009) + ")" }}
              >
                🍞{i < cheese && <em>🧀</em>}
              </span>
            ))}
          </div>
          <Hold
            title="Tostar"
            value={toast}
            change={bake}
            disabled={!bread || ready}
          />
        </div>
      </div>
      <footer>
        {order >= 0 && hint.startsWith("Arraste")
          ? "Uma porção de cada. Solte no verde."
          : hint}
        <button onClick={ready ? reset : finish}>
          {ready ? "Novo preparo" : "Servir na bandeja"}
        </button>
      </footer>
    </section>
  );
}
function Hold({
  title,
  value,
  change,
  disabled,
}: {
  title: string;
  value: number;
  change: (n: number) => void;
  disabled: boolean;
}) {
  const frame = useRef(0);
  const stop = () => cancelAnimationFrame(frame.current);
  useEffect(() => stop, []);
  return (
    <div className="hold">
      <div className="meter">
        <i style={{ left: value + "%" }} />
      </div>
      <button
        disabled={disabled}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          stop();
          const start = performance.now();
          function tick() {
            const next = Math.min(
              100,
              value + (performance.now() - start) / 33,
            );
            change(next);
            if (next < 100) frame.current = requestAnimationFrame(tick);
          }
          tick();
        }}
        onLostPointerCapture={stop}
        onPointerUp={stop}
        onPointerCancel={stop}
      >
        {title} · segure
      </button>
    </div>
  );
}
function ticket(n: number) {
  return (
    names[visits[n][0]] + " · " + visits[n][1].map((i) => items[i]).join(" + ")
  );
}
function App() {
  const [game, setGame] = useState(load);
  const world = useRef<ReturnType<typeof salon> | null>(null);
  const [present, mark] = useState([false, false]);
  const [selected, pick] = useState(-1);
  const [kitchen, show] = useState(false);
  const [busy, lock] = useState(false);
  const [dialog, talk] = useState(-1);
  const [result, report] = useState<string | null>(null);
  const [saved, status] = useState(true);
  const { day, choices, paid } = game;
  const slots = [day * 2, day * 2 + 1];
  const total = paid.reduce((a, b) => a + Math.max(0, b), 0);
  const good = paid.filter((n) => n > 0).length;
  const complete = day === 5;
  const closed = !complete && slots.every((i) => paid[i] >= 0);
  useEffect(() => {
    world.current = salon(document.querySelector("canvas")!, () => show(true));
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("cafe-story-1", JSON.stringify(game));
    } catch {
      status(false);
    }
  }, [game]);
  useEffect(() => {
    mark([false, false]);
    const timers = world.current!.guests.map((g, j) => {
      g.hide();
      if (complete || paid[slots[j]] >= 0) return;
      return setTimeout(
        () =>
          g.show(visits[slots[j]][0], () =>
            mark((old) => old.map((v, k) => k === j || v)),
          ),
        j * 1700,
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [day]);
  function walk(i: number, cb: () => void) {
    lock(true);
    world.current!.visit(i % 2, () => {
      lock(false);
      cb();
    });
  }
  function prepare(i: number) {
    pick(i);
    talk(-1);
    report(null);
    lock(true);
    world.current!.bench();
  }
  function deliver(error: string) {
    show(false);
    walk(selected, () => {
      if (!error) world.current!.guests[selected % 2].sip();
      report(error);
      talk(selected);
    });
  }
  function finish() {
    const i = dialog;
    const pay = result ? 0 : 12 + visits[i][1].length * 2;
    talk(-1);
    report(null);
    pick(-1);
    lock(true);
    mark((old) => old.map((v, j) => (j === i % 2 ? false : v)));
    world.current!.guests[i % 2].exit(() => {
      setGame({ ...game, paid: paid.map((v, j) => (i === j ? pay : v)) });
      lock(false);
    });
  }
  const current = visits[dialog];
  const party = choices[4] === 0 && choices[6] === 0;
  return (
    <main>
      <canvas
        style={{
          pointerEvents:
            busy || dialog >= 0 || closed || complete ? "none" : "auto",
        }}
      />
      <div className="brand">
        Café Aurora · {complete ? "Fim" : "Dia " + (day + 1)} · R$ {total} · ★{" "}
        {good}/10{!saved && " · Sem salvamento"}
      </div>
      {!complete && !closed && dialog < 0 && !kitchen && !busy && (
        <>
          {slots.map((i, j) =>
            present[j] && paid[i] < 0 ? (
              <button
                key={i}
                className={"call seat" + j}
                onClick={() => walk(i, () => talk(i))}
              >
                {names[visits[i][0]]} {choices[i] < 0 ? "•••" : "☕"}
              </button>
            ) : null,
          )}
          <footer>
            {titles[day]} · Toque no balão para atender
            <button
              onClick={() => {
                pick(-1);
                world.current!.bench();
              }}
            >
              Preparo livre
            </button>
          </footer>
        </>
      )}
      {busy && !kitchen && <footer>Atendimento em andamento…</footer>}
      {dialog >= 0 && (
        <aside>
          <strong>{ticket(dialog)}</strong>
          {result !== null ? (
            <>
              <p>
                {result
                  ? "Poxa, Helena! " + result
                  : [
                      "Do jeitinho que eu gosto!",
                      "Agora aguento a rota toda!",
                      "Tem gosto de infância.",
                      "Até o frio na barriga passou.",
                      "Você se lembrou da canela!",
                    ][current[0]]}
              </p>
              {result && (
                <button onClick={() => prepare(dialog)}>Refazer</button>
              )}
              <button onClick={finish}>
                {result ? "Por conta da casa" : "Receber"}
              </button>
            </>
          ) : choices[dialog] < 0 ? (
            <>
              <p>
                {memory(dialog, choices)} {current[2]}
              </p>
              {[0, 1].map((k) => (
                <button
                  key={k}
                  onClick={() =>
                    setGame({
                      ...game,
                      choices: choices.map((v, i) => (i === dialog ? k : v)),
                    })
                  }
                >
                  {current[k + 3]}
                </button>
              ))}
            </>
          ) : (
            <>
              <p>Uma porção de cada, por favor.</p>
              <button onClick={() => talk(-1)}>Anotar e voltar</button>
              <button onClick={() => prepare(dialog)}>Preparar</button>
            </>
          )}
        </aside>
      )}
      {kitchen && (
        <Kitchen
          order={selected}
          deliver={deliver}
          leave={() => {
            show(false);
            pick(-1);
            lock(false);
          }}
        />
      )}
      {(closed || complete) && (
        <aside>
          <strong>
            {complete
              ? "A mesa de Aurora"
              : "Dia " + (day + 1) + " · " + titles[day]}
          </strong>
          <p>
            {complete
              ? (party
                  ? "A turma da Lia lotou a casa na estreia de Caio. "
                  : "Caio fez uma apresentação íntima. ") +
                (choices[8] === 0
                  ? "Aos domingos, a família descansa. "
                  : "Os vizinhos se revezam aos domingos. ") +
                (choices[9] === 0
                  ? "Helena e Aurora tomaram café juntas até escurecer."
                  : "Aurora puxou mais uma cadeira. Dessa vez, todos couberam.")
              : "Caixa do dia · R$ " + (paid[slots[0]] + paid[slots[1]])}
          </p>
          <button
            onClick={() => {
              if (complete) {
                if (confirm("Apagar esta história e começar de novo?"))
                  setGame(fresh());
              } else setGame({ ...game, day: day + 1 });
            }}
          >
            {complete
              ? "Jogar de novo"
              : day === 4
                ? "Ver desfecho"
                : "Abrir dia " + (day + 2)}
          </button>
        </aside>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
