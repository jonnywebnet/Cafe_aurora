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
function Kitchen({ leave }: { leave: () => void }) {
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
    serve(true);
  }
  return (
    <section>
      <header>
        <button onClick={leave}>‹ Salão</button>
        <strong>Bancada da Helena</strong>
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
        {hint}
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
function App() {
  const [kitchen, show] = useState(false);
  const bench = useRef(() => {});
  useEffect(() => {
    bench.current = salon(document.querySelector("canvas")!, () => show(true));
  }, []);
  return (
    <main>
      <canvas />
      <div className="brand">Café Aurora</div>
      <footer>
        Toque no piso para caminhar
        <button onClick={() => bench.current()}>Ir à bancada ›</button>
      </footer>
      {kitchen && <Kitchen leave={() => show(false)} />}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
