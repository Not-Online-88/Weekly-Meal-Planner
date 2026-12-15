import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_RECIPES,
  DAILY_CARBS,
  DAILY_FAT,
  DAILY_FIBER,
  DAILY_KCAL,
  DAILY_PROTEIN,
  DAYS,
  DINNER_CARBS,
  DINNER_KCAL,
  DINNER_PROTEIN,
  WEEKS,
  WHEEL_COLORS,
  fmt,
  type GroceryCat,
  type Ingredient,
  type Recipe,
} from "@/data/plan";

export const Route = createFileRoute("/")({ component: Home });

const STORAGE_KEY = "ride-fuel-v1";

type Mode = "week" | "dinner";
type State = {
  weekId: number;
  mult: number;
  mode: Mode;
  scope: "all" | "category";
  spun: number[];
  checks: Record<string, boolean>;
  minimized: Record<string, boolean>;
  spotlight: string | null;
};

const DEFAULT_STATE: State = {
  weekId: 1,
  mult: 1,
  mode: "week",
  scope: "all",
  spun: [],
  checks: {},
  minimized: {},
  spotlight: null,
};

const CAT_LABEL: Record<GroceryCat, string> = {
  protein: "Proteins",
  produce: "Produce",
  grain: "Grains & Starches",
  pantry: "Pantry & Oils",
  spice: "Spices & Seasonings",
};
const CAT_ORDER: GroceryCat[] = ["protein", "produce", "grain", "pantry", "spice"];

function loadState(): State {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<State>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function wedge(i: number, n: number, r: number) {
  const a0 = (360 / n) * i;
  const a1 = (360 / n) * (i + 1);
  const [x0, y0] = polar(160, 160, r, a0);
  const [x1, y1] = polar(160, 160, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M 160 160 L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`;
}

function scaleText(steps: string, mult: number) {
  if (mult === 1) return steps;
  return steps
    .replace(/(\d+(?:\.\d+)?)\s*g\b/g, (_, n: string) => `${fmt(Number(n) * mult)} g`)
    .replace(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?\s*oz\b/g, (_, a: string, b?: string) => {
      const left = fmt(Number(a) * mult);
      if (!b) return `${left} oz`;
      return `${left}–${fmt(Number(b) * mult)} oz`;
    });
}

function Home() {
  const [state, setState] = useState<State>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const rotRef = useRef(0);

  useEffect(() => {
    const saved = loadState();
    setState(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const week = WEEKS[state.weekId - 1] ?? WEEKS[0];
  const segment = 360 / WEEKS.length;

  const shop = useMemo(() => {
    const map = new Map<string, Ingredient & { key: string }>();
    for (const recipe of week.recipes) {
      for (const ing of recipe.ingredients) {
        const key = `${ing.cat}|${ing.name}`;
        const prev = map.get(key);
        if (prev) {
          prev.g += ing.g;
          prev.oz += ing.oz;
        } else {
          map.set(key, { ...ing, key });
        }
      }
    }
    const groups = CAT_ORDER.map((cat) => ({
      cat,
      label: CAT_LABEL[cat],
      items: [...map.values()]
        .filter((i) => i.cat === cat)
        .sort((a, b) => a.name.localeCompare(b.name)),
    })).filter((g) => g.items.length > 0);
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    const checked = groups.reduce(
      (n, g) => n + g.items.filter((i) => state.checks[`${state.weekId}|${state.mult}|${i.key}`]).length,
      0,
    );
    return { groups, total, checked };
  }, [week, state.checks, state.weekId, state.mult]);

  function patch(partial: Partial<State>) {
    setState((s) => ({ ...s, ...partial }));
  }

  function spin() {
    if (spinning) return;
    setSpinning(true);
    const idx = Math.floor(Math.random() * WEEKS.length);
    const chosen = WEEKS[idx];
    const jitter = (Math.random() - 0.5) * (segment * 0.55);
    const current = rotRef.current;
    const normalized = ((current % 360) + 360) % 360;
    const targetMod = (360 - (idx * segment + segment / 2) + jitter + 360) % 360;
    let delta = targetMod - normalized;
    if (delta < 0) delta += 360;
    const next = current + 360 * (5 + Math.floor(Math.random() * 2)) + delta;
    rotRef.current = next;
    setRotation(next);

    window.setTimeout(() => {
      const spun = state.spun.includes(chosen.id) ? state.spun : [...state.spun, chosen.id];
      if (state.mode === "week") {
        setState((s) => ({
          ...s,
          weekId: chosen.id,
          spun,
          spotlight: null,
        }));
        setResult(chosen.theme);
      } else {
        const pool =
          state.scope === "category"
            ? ALL_RECIPES.filter((r) => r.weekId === (state.weekId || chosen.id))
            : ALL_RECIPES;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const weekId = state.scope === "category" ? state.weekId : pick.weekId;
        setState((s) => ({
          ...s,
          weekId,
          spun: s.spun.includes(weekId) ? s.spun : [...s.spun, weekId],
          spotlight: `${weekId}-${pick.day}`,
        }));
        setResult(pick.title);
      }
      setSpinning(false);
    }, 4200);
  }

  function pickDinner() {
    const pool =
      state.scope === "category" ? ALL_RECIPES.filter((r) => r.weekId === state.weekId) : ALL_RECIPES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setState((s) => ({
      ...s,
      weekId: pick.weekId,
      spotlight: `${pick.weekId}-${pick.day}`,
      spun: s.spun.includes(pick.weekId) ? s.spun : [...s.spun, pick.weekId],
    }));
    setResult(pick.title);
    document.getElementById(`card-${pick.weekId}-${pick.day}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function checkKey(itemKey: string) {
    return `${state.weekId}|${state.mult}|${itemKey}`;
  }

  const dinnerMacros = {
    kcal: DINNER_KCAL * state.mult,
    p: DINNER_PROTEIN * state.mult,
    c: DINNER_CARBS * state.mult,
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-lg px-4 pb-16 pt-5">
      <header className="mb-5">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">100–200 miles / week</p>
        <h1 className="font-display text-4xl leading-none text-fg">Ride Fuel</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Daily target {fmt(DAILY_KCAL)} kcal · {fmt(DAILY_PROTEIN)} g protein · {fmt(DAILY_CARBS)} g carbs ·{" "}
          {fmt(DAILY_FAT)} g fat · {fmt(DAILY_FIBER)} g fiber, plus on-bike fuel. Dinner formula at 1x is ~930 kcal,
          48 g protein, 130 g carbs.
        </p>
      </header>

      <section className="rounded-2xl border border-border bg-surface p-4">
        <div className="mb-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => patch({ mode: "week", spotlight: null })}
            className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
              state.mode === "week" ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg"
            }`}
          >
            Weekly spin
          </button>
          <button
            type="button"
            onClick={() => patch({ mode: "dinner" })}
            className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
              state.mode === "dinner" ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg"
            }`}
          >
            Single dinner
          </button>
        </div>

        {state.mode === "dinner" && (
          <div className="mb-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => patch({ scope: "all" })}
              className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
                state.scope === "all" ? "bg-fg text-bg" : "bg-surface-2 text-muted"
              }`}
            >
              All 96 recipes
            </button>
            <button
              type="button"
              onClick={() => patch({ scope: "category" })}
              className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
                state.scope === "category" ? "bg-fg text-bg" : "bg-surface-2 text-muted"
              }`}
            >
              This category
            </button>
          </div>
        )}

        <div className="relative mx-auto mb-4 aspect-square w-full max-w-[340px]">
          <div className="absolute top-0 left-1/2 z-10 -translate-x-1/2">
            <div className="h-0 w-0 border-x-[10px] border-t-[16px] border-x-transparent border-t-fg" />
          </div>
          <svg
            viewBox="0 0 320 320"
            className="spin-disc h-full w-full drop-shadow-lg"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? "transform 4.1s cubic-bezier(0.12, 0.7, 0.12, 1)" : "none",
            }}
            aria-hidden
          >
            {WEEKS.map((w, i) => {
              const mid = i * segment + segment / 2;
              const [lx, ly] = polar(160, 160, 108, mid);
              return (
                <g key={w.id}>
                  <path d={wedge(i, 16, 152)} fill={WHEEL_COLORS[i]} stroke="#1a1612" strokeWidth="1.5" />
                  <text
                    x={lx}
                    y={ly}
                    fill="#1a1612"
                    fontSize="13"
                    fontWeight="700"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {w.id}
                  </text>
                </g>
              );
            })}
            <circle cx="160" cy="160" r="28" fill="#1a1612" />
            <circle cx="160" cy="160" r="22" fill="#e07a3d" />
          </svg>
        </div>

        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="min-h-12 w-full rounded-xl bg-primary text-base font-bold text-primary-fg disabled:opacity-60"
        >
          {spinning ? "Spinning…" : state.mode === "week" ? "Spin a category" : "Spin for a dinner"}
        </button>
        {state.mode === "dinner" && (
          <button
            type="button"
            onClick={pickDinner}
            className="mt-2 min-h-11 w-full rounded-xl bg-surface-2 text-sm font-semibold text-fg"
          >
            Pick without the wheel
          </button>
        )}
        {result && <p className="mt-3 text-center text-sm font-semibold text-fg">{result}</p>}

        <div className="mt-4 flex items-center justify-between gap-3 text-xs text-muted">
          <span>
            Spun {state.spun.length} / 16 categories
          </span>
          <button
            type="button"
            className="min-h-11 rounded-lg px-3 font-semibold text-fg underline decoration-border underline-offset-4"
            onClick={() => patch({ spun: [] })}
          >
            Reset spun
          </button>
        </div>
        {result && <p className="mt-3 text-center text-sm font-semibold text-fg">{result}</p>}

        <ol className="mt-4 grid grid-cols-1 gap-1.5">
          {WEEKS.map((w) => {
            const active = state.weekId === w.id;
            const spun = state.spun.includes(w.id);
            return (
              <li key={w.id}>
                <button
                  type="button"
                  onClick={() => patch({ weekId: w.id, spotlight: null })}
                  className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${
                    active ? "text-bg" : "bg-surface-2 text-fg"
                  }`}
                  style={active ? { background: WHEEL_COLORS[w.id - 1] } : undefined}
                >
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold text-bg"
                    style={{ background: active ? "#1a1612" : WHEEL_COLORS[w.id - 1], color: active ? "#f4efe6" : "#1a1612" }}
                  >
                    {w.id}
                  </span>
                  <span className="flex-1">{w.theme}</span>
                  {spun && <span className={`text-xs ${active ? "text-bg" : "text-done"}`}>Spun</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mt-4 rounded-2xl border border-border bg-surface p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Category {week.id}</p>
            <h2 className="font-display text-2xl leading-tight text-fg">{week.theme}</h2>
          </div>
          <p className="text-right text-xs text-muted">
            Dinner {fmt(dinnerMacros.kcal)} kcal
            <br />
            {fmt(dinnerMacros.p)} g P · {fmt(dinnerMacros.c)} g C
          </p>
        </div>
        <p className="mt-2 text-sm text-muted">Portion multiplier scales every gram and ounce, plus dinner macros.</p>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => patch({ mult: n })}
              className={`min-h-11 rounded-xl text-sm font-bold ${
                state.mult === n ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg"
              }`}
            >
              {n}x
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4 space-y-3">
        {week.recipes.map((recipe) => (
          <RecipeCard
            key={recipe.day}
            recipe={recipe}
            weekId={week.id}
            mult={state.mult}
            minimized={!!state.minimized[`${week.id}-${recipe.day}`]}
            spotlight={state.spotlight === `${week.id}-${recipe.day}`}
            onToggle={() =>
              setState((s) => {
                const key = `${week.id}-${recipe.day}`;
                return { ...s, minimized: { ...s.minimized, [key]: !s.minimized[key] } };
              })
            }
          />
        ))}
        <article className="rounded-2xl border border-dashed border-border bg-surface-2 p-4">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Sunday</p>
          <h3 className="font-display text-xl text-fg">Open Recipe Night</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            Your choice of dinner recipe. Keep Sunday daytime oats, smoothie, and hummus plate on plan.
          </p>
        </article>
      </section>

      <section className="mt-5 rounded-2xl border border-border bg-surface p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl text-fg">Shopping list</h2>
            <p className="text-sm text-muted">
              {week.theme} · {state.mult}x · {shop.checked}/{shop.total} checked
            </p>
          </div>
          <button
            type="button"
            className="min-h-11 rounded-xl bg-surface-2 px-3 text-sm font-semibold text-fg"
            onClick={() => {
              setState((s) => {
                const checks = { ...s.checks };
                const prefix = `${s.weekId}|${s.mult}|`;
                for (const key of Object.keys(checks)) {
                  if (key.startsWith(prefix)) delete checks[key];
                }
                return { ...s, checks };
              });
            }}
          >
            Reset checks
          </button>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full bg-done"
            style={{ width: shop.total ? `${(shop.checked / shop.total) * 100}%` : "0%" }}
          />
        </div>
        {shop.groups.map((group) => (
          <div key={group.cat} className="mt-4">
            <h3 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">{group.label}</h3>
            <ul className="mt-1">
              {group.items.map((item) => {
                const id = checkKey(item.key);
                const on = !!state.checks[id];
                return (
                  <li key={item.key}>
                    <label className="flex min-h-11 items-center gap-3 border-b border-border py-2">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() =>
                          setState((s) => ({ ...s, checks: { ...s.checks, [id]: !s.checks[id] } }))
                        }
                        className="size-5 accent-[var(--color-done)]"
                      />
                      <span className={`flex-1 text-sm ${on ? "text-muted line-through" : "text-fg"}`}>
                        {item.name}
                      </span>
                      <span className={`text-xs tabular-nums ${on ? "text-muted line-through" : "text-muted"}`}>
                        {fmt(item.g * state.mult)} g · {fmt(item.oz * state.mult)} oz
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <p className="mt-6 text-center text-xs leading-relaxed text-muted">
        Informational only. For medical advice or diagnosis, consult a professional. Companion ride schedule, Sunday
        prep, hummus, and full shopping lists live in File 1.
      </p>
    </main>
  );
}

function RecipeCard({
  recipe,
  weekId,
  mult,
  minimized,
  spotlight,
  onToggle,
}: {
  recipe: Recipe;
  weekId: number;
  mult: number;
  minimized: boolean;
  spotlight: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      id={`card-${weekId}-${recipe.day}`}
      className={`rounded-2xl border bg-surface p-4 ${spotlight ? "border-primary" : "border-border"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">{recipe.day}</p>
          <h3 className={`font-display text-xl leading-snug text-fg ${minimized ? "text-base" : ""}`}>
            {recipe.title}
          </h3>
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="min-h-11 shrink-0 rounded-xl bg-surface-2 px-3 text-xs font-bold text-fg"
        >
          {minimized ? "Expand" : "Done / Minimize"}
        </button>
      </div>
      {!minimized && (
        <>
          <p className="mt-3 text-sm leading-relaxed text-fg">{scaleText(recipe.baseSteps, mult)}</p>
          <ul className="mt-3 space-y-1">
            {recipe.ingredients.map((ing) => (
              <li key={ing.name} className="flex justify-between gap-3 text-sm">
                <span className="text-fg">{ing.name}</span>
                <span className="shrink-0 text-muted tabular-nums">
                  {fmt(ing.g * mult)} g · {fmt(ing.oz * mult)} oz
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}
