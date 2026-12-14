import { useId } from 'react';

/* ──────────────────────────────────────────────────────────────────────
   Topic-fit visuals for the Stokes' law lab deck. Hand-built SVG, no deps,
   all colour from the theme tokens. Kept in one file so the deck imports a
   small, focused figure kit.
   ────────────────────────────────────────────────────────────────────── */

const clean = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

/* 1 — Laminar shear between a moving plate and a fixed plate. */
export function VelocityGradient() {
  const uid = clean(useId());
  const arrow = `${uid}a`;
  const layers = [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1];
  return (
    <svg
      viewBox="0 0 480 380"
      className="fig-svg"
      role="img"
      aria-label="Linear laminar velocity gradient between a moving top plate and a fixed bottom plate"
    >
      <defs>
        <marker
          id={arrow}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M0 1 L9 5 L0 9 z" fill="var(--primary)" />
        </marker>
        <linearGradient id={`${uid}p`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* fluid body */}
      <rect
        x="60"
        y="64"
        width="340"
        height="252"
        fill={`url(#${uid}p)`}
        opacity="0.16"
      />

      {/* moving plate */}
      <line
        x1="58"
        y1="64"
        x2="402"
        y2="64"
        stroke="var(--fg)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="190"
        y1="40"
        x2="330"
        y2="40"
        stroke="var(--primary)"
        strokeWidth="2"
        markerEnd={`url(#${arrow})`}
      />
      <text x="204" y="31" className="fig-label accent">
        moving plate · U
      </text>

      {/* fixed plate */}
      <line
        x1="58"
        y1="316"
        x2="402"
        y2="316"
        stroke="var(--fg-muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text x="60" y="340" className="fig-label">
        fixed plate · u = 0
      </text>

      {/* velocity profile arrows — short at the wall, long at the plate */}
      {layers.map((v, i) => {
        const y = 300 - i * 34;
        const x2 = 92 + v * 250;
        return v === 0 ? (
          <circle key={i} cx="92" cy={y} r="3" fill="var(--fg-faint)" />
        ) : (
          <line
            key={i}
            x1="92"
            y1={y}
            x2={x2}
            y2={y}
            stroke="var(--primary)"
            strokeWidth="2"
            strokeLinecap="round"
            markerEnd={`url(#${arrow})`}
            opacity={0.4 + v * 0.6}
          />
        );
      })}

      {/* the profile itself */}
      <line
        x1="92"
        y1="300"
        x2="342"
        y2="96"
        stroke="var(--primary)"
        strokeWidth="1.4"
        strokeDasharray="4 6"
        opacity="0.7"
      />
      <text x="352" y="190" className="fig-label accent">
        u(y)
      </text>
      <text x="250" y="252" className="fig-label">
        du/dy = constant
      </text>
    </svg>
  );
}

/* 2 — Velocity rising from release and flattening at terminal velocity. */
export function VelocityTimeChart() {
  const uid = clean(useId());
  const x0 = 76;
  const x1 = 456;
  const y0 = 308;
  const yt = 94;
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const x = x0 + t * (x1 - x0);
    const y = y0 - (1 - Math.exp(-3.4 * t)) * 214;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const line = pts.join(' ');
  const area = `${line} L${x1},${y0} L${x0},${y0} Z`;
  return (
    <svg
      viewBox="0 0 500 370"
      className="fig-svg"
      role="img"
      aria-label="Velocity-time curve rising quickly then flattening at the terminal velocity asymptote"
    >
      <defs>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.26" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* grid */}
      {[0.25, 0.5, 0.75].map((f) => (
        <line
          key={f}
          x1={x0}
          x2={x1}
          y1={y0 - (y0 - yt) * f}
          y2={y0 - (y0 - yt) * f}
          stroke="var(--hair-2)"
          strokeWidth="1"
        />
      ))}

      {/* axes */}
      <line
        x1={x0}
        y1="40"
        x2={x0}
        y2={y0}
        stroke="var(--fg-faint)"
        strokeWidth="1.5"
      />
      <line
        x1={x0}
        y1={y0}
        x2="470"
        y2={y0}
        stroke="var(--fg-faint)"
        strokeWidth="1.5"
      />

      {/* terminal velocity asymptote */}
      <line
        x1={x0}
        x2="470"
        y1={yt}
        y2={yt}
        stroke="var(--primary)"
        strokeWidth="1.4"
        strokeDasharray="5 7"
        opacity="0.8"
      />
      <text x="470" y={yt - 10} textAnchor="end" className="fig-label accent">
        v = vₜ
      </text>

      {/* curve */}
      <path d={area} fill={`url(#${uid}f)`} />
      <path
        d={line}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* endpoints + stage hints */}
      <circle cx={x0} cy={y0} r="4" fill="var(--primary)" />
      <circle cx={x1} cy={101.1} r="4.5" fill="var(--primary)" />
      <circle
        cx={x1}
        cy={101.1}
        r="10"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="1"
        opacity="0.35"
      />

      <text x={x0 - 14} y={y0 + 4} textAnchor="end" className="fig-label">
        0
      </text>
      <text x={x0 + 8} y={y0 + 24} className="fig-label">
        release · t = 0
      </text>
      <text x="468" y={y0 + 24} textAnchor="end" className="fig-label">
        time · t
      </text>
      <text x={x0 - 14} y="56" textAnchor="end" className="fig-label">
        v
      </text>
      <text x="270" y="62" textAnchor="middle" className="fig-label">
        drag grows with speed
      </text>
    </svg>
  );
}

/* 3 — Free-body diagram at terminal velocity. */
export function FreeBodyDiagram() {
  const uid = clean(useId());
  const down = `${uid}d`;
  const up = `${uid}u`;
  return (
    <svg
      viewBox="0 0 460 400"
      className="fig-svg"
      role="img"
      aria-label="Free-body diagram of a falling sphere showing weight downward, buoyancy upward and Stokes drag upward"
    >
      <defs>
        <radialGradient id={`${uid}s`} cx="36%" cy="30%" r="72%">
          <stop
            offset="0%"
            stopColor="color-mix(in srgb, var(--primary) 26%, #ffffff)"
          />
          <stop offset="48%" stopColor="var(--primary)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.9" />
        </radialGradient>
        <marker
          id={down}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1 L9 5 L0 9 z" fill="var(--fg-muted)" />
        </marker>
        <marker
          id={up}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M0 1 L9 5 L0 9 z" fill="var(--primary)" />
        </marker>
      </defs>

      {/* sphere */}
      <circle
        cx="230"
        cy="200"
        r="48"
        fill={`url(#${uid}s)`}
        stroke="var(--primary)"
        strokeWidth="1.5"
      />
      <circle
        cx="230"
        cy="200"
        r="62"
        fill="none"
        stroke="var(--hair)"
        strokeDasharray="3 6"
      />

      {/* weight — down */}
      <line
        x1="230"
        y1="252"
        x2="230"
        y2="352"
        stroke="var(--fg-muted)"
        strokeWidth="2.4"
        markerEnd={`url(#${down})`}
      />
      <text x="244" y="300" className="fig-label">
        W
      </text>
      <text x="244" y="318" className="fig-formula">
        ρ<tspan className="fig-sub">s</tspan> V
        <tspan className="fig-sub">s</tspan> g
      </text>

      {/* buoyancy — up */}
      <line
        x1="190"
        y1="182"
        x2="190"
        y2="92"
        stroke="var(--primary)"
        strokeWidth="2.4"
        markerEnd={`url(#${up})`}
      />
      <text x="204" y="140" className="fig-label">
        F<tspan className="fig-sub">b</tspan>
      </text>
      <text x="204" y="158" className="fig-formula">
        ρ<tspan className="fig-sub">f</tspan> V
        <tspan className="fig-sub">s</tspan> g
      </text>

      {/* Stokes drag — up */}
      <line
        x1="270"
        y1="182"
        x2="270"
        y2="72"
        stroke="var(--primary)"
        strokeWidth="2.4"
        markerEnd={`url(#${up})`}
      />
      <text x="284" y="118" className="fig-label">
        F<tspan className="fig-sub">d</tspan>
      </text>
      <text x="284" y="136" className="fig-formula">
        6πμ r v
      </text>

      <text x="230" y="384" textAnchor="middle" className="fig-label accent">
        at vₜ · F<tspan className="fig-sub">d</tspan> + F
        <tspan className="fig-sub">b</tspan> = W
      </text>
    </svg>
  );
}

/* 4 — The governing relation, set as a real stacked fraction. The d-form is
   primary (d is what we measure); the r-form is shown as a supporting line. */
export function StokesEquation() {
  return (
    <div className="eq-stack">
      <div
        className="eq"
        aria-label="mu equals d squared times the density difference times g, over eighteen v-t"
      >
        <span className="eq-lhs">μ</span>
        <span className="eq-op">=</span>
        <span className="eq-frac">
          <span className="eq-num">
            d² (ρ<sub>s</sub> − ρ<sub>f</sub>) g
          </span>
          <span className="eq-den">18 vₜ</span>
        </span>
      </div>
      <div className="eq-alt">
        equivalently, with <span className="formula-inline">r = d/2</span>:
        μ = 2r² (ρ<sub>s</sub> − ρ<sub>f</sub>) g / 9vₜ
      </div>
    </div>
  );
}
