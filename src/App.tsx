import Deck from './deck/Deck';
import Slide from './deck/Slide';
import Build from './deck/Build';
import Reveal from './deck/Reveal';
import Cover from './components/Cover';
import Split from './components/Split';
import Bento from './components/Bento';
import Section from './components/Section';
import Agenda from './components/Agenda';
import Steps from './components/Steps';
import Table from './components/Table';
import Timeline from './components/Timeline';
import Contrast from './components/Contrast';
import ModelViewer from './components/ModelViewer';
import {
  VelocityGradient,
  VelocityTimeChart,
  FreeBodyDiagram,
  StokesEquation,
} from './components/LabFigures';

/* ══════════════════════════════════════════════════════════════════════
   Measuring Fluid Viscosity via Stokes' Law
   Fluid Mechanics Laboratory — dual-cylinder falling-sphere viscometer.
   ══════════════════════════════════════════════════════════════════════ */

export default function App() {
  return (
    <Deck>
      {/* 01 — Cover */}
      <Cover
        nav="Title"
        notes="Open with the apparatus on the bench if possible. Name the method — falling sphere, terminal velocity — and say the deck ends with a live demo."
        kicker="Fluid Mechanics Laboratory"
        title={
          <>
            Measuring fluid <span className="accent-text">viscosity</span>
            <br />
            via Stokes’ law
          </>
        }
        subtitle="Experimental determination using a dual-cylinder falling-sphere viscometer."
        image="/streamlines.svg"
        foot="Dual-cylinder viscometer · terminal velocity · error analysis"
      />

      {/* Team — five portrait cards in one row; names/photos in public/team/ */}
      <Slide
        nav="Team"
        notes="Introduce each team member by name: Abdulrahman Adel, Abdulrahman Wael, Ali Abood, Mahmoud Hafez, and Mohamed Aburaya."
      >
        <Reveal>
          <h2 className="headline team-title">Meet the Team</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="team-row">
            {[
              { name: 'Abdulrahman Adel', img: '/team/abdulrahman-adel.jpg' },
              { name: 'Abdulrahman Wael', img: '/team/abdulrahman-wael.jpg' },
              { name: 'Ali Abood', img: '/team/ali-abood.jpg' },
              { name: 'Mahmoud Hafez', img: '/team/mahmoud-hafez.jpg' },
              { name: 'Mohamed Aburaya', img: '/team/mohamed-aburaya.jpg' },
            ].map((p) => (
              <figure key={p.name} className="team-card mat">
                <div className="team-photo">
                  <img src={p.img} alt={p.name} />
                </div>
                <figcaption className="team-name">{p.name}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </Slide>

      {/* 02 — Agenda */}
      <Agenda
        nav="Agenda"
        notes="Keep this under thirty seconds. The arc is theory → apparatus → data → error budget."
        kicker="Agenda"
        title="From shear stress to a measured viscosity."
        items={[
          { title: 'What viscosity is — and why it matters', hint: 'Theory' },
          { title: 'Terminal velocity and the force balance', hint: 'Theory' },
          { title: 'Stokes’ law and its validity limits', hint: 'Theory' },
          { title: 'The dual-cylinder apparatus', hint: 'Method' },
          {
            title: 'Data extraction, error control, and key takeaways',
            hint: 'Analysis',
          },
        ]}
      />

      {/* 03 — What is viscosity */}
      <Split
        nav="Viscosity"
        notes="Point at the profile: velocity is zero at the wall and maximum at the plate, so du/dy is constant. That linear gradient is the definition of Newtonian behaviour."
        kicker="Core concept"
        title={
          <>
            A fluid’s <span className="accent-text">internal friction.</span>
          </>
        }
        body={
          <>
            <p style={{ margin: '0 0 2px' }}>
              Viscosity is a fluid’s resistance to flow and shear deformation —
              momentum exchanged between adjacent layers moving at different
              speeds.
            </p>
            <div className="def-grid">
              <div className="def">
                <span className="def-k">Dynamic viscosity · μ</span>
                <p>
                  Relates shear stress to the velocity gradient, τ = μ (du/dy).
                  It is the “thickness” you feel.
                </p>
              </div>
              <div className="def">
                <span className="def-k">Kinematic viscosity · ν = μ / ρ</span>
                <p>
                  Normalises by density and governs how quickly momentum
                  diffuses under gravity.
                </p>
              </div>
            </div>
          </>
        }
        media={
          <div className="fig-panel">
            <div className="fig-card">
              <VelocityGradient />
              <div className="fig-caption">
                Laminar shear between a fixed plate and a moving plate. The
                linear profile means du/dy is constant across the gap.
              </div>
            </div>
          </div>
        }
      />

      {/* 04 — Why it matters */}
      <Bento
        nav="Why measure"
        notes="Don't read all four. Land on pipeline economics and temperature sensitivity — both are what the lab measurement is actually protecting."
        kicker="Why it matters"
        title="Viscosity is a design parameter."
        tiles={[
          {
            k: 'Pipeline flow',
            title: 'Pressure drop & pumping',
            body: 'Predicts head loss, pump power, and the cost of moving fluid through a line.',
            c: 7,
            variant: 'glow',
          },
          {
            k: 'Lubrication',
            title: 'Film thickness & wear',
            body: 'Keeps bearings on a protective oil film instead of metal-on-metal contact.',
            c: 5,
          },
          {
            k: 'Quality control',
            title: 'Batch consistency',
            body: 'Verifies oils, polymers, paints, and coatings against specification.',
            c: 5,
          },
          {
            k: 'Thermal sensitivity',
            title: 'Temperature is a lever',
            body: 'Small temperature shifts change viscosity sharply — and can change the flow regime.',
            c: 7,
          },
        ]}
      />

      {/* 05 — Terminal velocity */}
      <Split
        nav="Terminal velocity"
        notes="Click through the three stages one at a time. The key correction to the room: terminal velocity means zero acceleration, not zero motion."
        kicker="Transient → steady state"
        title={
          <>
            It stops accelerating —{' '}
            <span className="accent-text">not moving.</span>
          </>
        }
        body={
          <div className="stage-list">
            <div className="stage-item">
              <span className="stage-n">01</span>
              <div>
                <h3>Release</h3>
                <p>
                  At t = 0 and v = 0, gravity dominates and the sphere
                  accelerates hardest.
                </p>
              </div>
            </div>
            <Build at={1}>
              <div className="stage-item">
                <span className="stage-n">02</span>
                <div>
                  <h3>Viscous deceleration</h3>
                  <p>
                    As v rises, upward drag grows in proportion (F
                    <sub>d</sub> ∝ v), so net acceleration falls.
                  </p>
                </div>
              </div>
            </Build>
            <Build at={2}>
              <div className="stage-item">
                <span className="stage-n">03</span>
                <div>
                  <h3>Terminal velocity</h3>
                  <p>
                    Drag plus buoyancy equals weight, ΣF = 0, and the ball
                    falls at a constant vₜ.
                  </p>
                </div>
              </div>
            </Build>
          </div>
        }
        media={
          <div className="fig-panel">
            <div className="fig-card">
              <VelocityTimeChart />
              <div className="fig-caption">
                Velocity climbs steeply, then flattens onto the dashed
                terminal-velocity plateau. Timing must start after the knee.
              </div>
            </div>
          </div>
        }
      />

      {/* 06 — Force balance */}
      <Split
        flip
        nav="Force balance"
        notes="Walk the three arrows. Emphasise that two upward forces share the load — ignoring buoyancy in a dense fluid biases μ upward."
        kicker="Free-body diagram"
        title={
          <>
            Three forces, <span className="accent-text">one equilibrium.</span>
          </>
        }
        body={
          <>
            <div className="force-list">
              <div className="force-row">
                <span className="force-k">Weight</span>
                <span className="force-eq">
                  W = ρ<sub>s</sub> V<sub>s</sub> g
                </span>
                <span className="force-dir">↓ down</span>
              </div>
              <div className="force-row">
                <span className="force-k">Buoyancy</span>
                <span className="force-eq">
                  F<sub>b</sub> = ρ<sub>f</sub> V<sub>s</sub> g
                </span>
                <span className="force-dir">↑ up</span>
              </div>
              <div className="force-row">
                <span className="force-k">Stokes drag</span>
                <span className="force-eq">
                  F<sub>d</sub> = 6πμ r v
                </span>
                <span className="force-dir">↑ up</span>
              </div>
            </div>
            <p className="force-note">
              At terminal velocity the upward forces cancel the weight:
              F<sub>d</sub> + F<sub>b</sub> = W. That equality is what turns a
              stopwatch measurement into a viscosity.
            </p>
            <span className="eq-chip">ΣF = 0 → constant vₜ</span>
          </>
        }
        media={
          <div className="fig-panel">
            <div className="fig-card">
              <FreeBodyDiagram />
              <div className="fig-caption">
                Upward drag and buoyancy grow until they balance the sphere’s
                weight. Net force goes to zero; speed stays at vₜ.
              </div>
            </div>
          </div>
        }
      />

      {/* 07 — Stokes' law */}
      <Slide
        center
        nav="Stokes' law"
        notes="Read the equation once, then reveal the three conditions. The lab only measures viscosity if all three hold — otherwise you are measuring the apparatus."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 12 }}>
            Governing relation
          </div>
          <h2
            className="headline"
            style={{ marginInline: 'auto', marginBottom: 'clamp(8px,1.4vh,14px)' }}
          >
            Solve the force balance for{' '}
            <span className="accent-text">viscosity.</span>
          </h2>
          <p
            className="lead"
            style={{
              marginInline: 'auto',
              maxWidth: '62ch',
              fontSize: 'clamp(15px,1.7vw,20px)',
            }}
          >
            Substitute the sphere’s volume and solve for μ. Radius and density
            contrast set the driving force; terminal velocity sets the response.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="eq-card mat">
            <StokesEquation />
            <div className="eq-note">
              r = sphere radius · SI units throughout · ρ<sub>s</sub> &gt; ρ<sub>f</sub>{' '}
              for a falling sphere
            </div>
          </div>
        </Reveal>
        <div className="validity">
          <div className="vcard">
            <span className="vcard-n">01 · CREEPING FLOW</span>
            <h3>Low Reynolds number</h3>
            <p>
              <span className="formula-inline">
                Re = ρ<sub>f</sub> vₜ d / μ ≪ 1
              </span>
              . Inertia is negligible; the flow closes around the sphere.
            </p>
          </div>
          <Build at={1}>
            <div className="vcard">
              <span className="vcard-n">02 · UNBOUNDED MEDIUM</span>
              <h3>Wall effects negligible</h3>
              <p>
                The tube diameter is much larger than the sphere, so the walls
                do not restrict fluid backflow.
              </p>
            </div>
          </Build>
          <Build at={2}>
            <div className="vcard">
              <span className="vcard-n">03 · IDEAL GEOMETRY</span>
              <h3>Smooth, homogeneous system</h3>
              <p>
                A rigid sphere falls through a Newtonian fluid at constant
                temperature, without spin or surface contamination.
              </p>
            </div>
          </Build>
        </div>
      </Slide>

      {/* 08 — Section divider */}
      <Section
        nav="Apparatus"
        notes="Breathe. We leave the theory and pick up the hardware."
        n={2}
        kicker="Part two"
        title={
          <>
            Apparatus{' '}
            <span className="accent-text" style={{ whiteSpace: 'nowrap' }}>
              & method.
            </span>
          </>
        }
      />

      {/* 09 — 3D apparatus */}
      <Split
        nav="The viscometer"
        notes="Orbit the model while you talk. Point out the two matched columns: the second one is what makes repeat trials practical in a single lab session."
        kicker="Dual-cylinder viscometer"
        title={
          <>
            Two columns,{' '}
            <span className="accent-text">repeatable trials.</span>
          </>
        }
        body={
          <>
            <p style={{ margin: '0 0 2px' }}>
              A vertical frame holds two graduated cylinders side by side. The
              second column lets you repeat a run without resetting the first —
              or compare two fluids at once.
            </p>
            <div className="part-list">
              <div className="part">
                <span className="part-dot" />
                <div>
                  <p className="part-k">Structural frame</p>
                  <p>
                    Rigid side supports and a top shelf keep both cylinders
                    vertical and square to the bench.
                  </p>
                </div>
              </div>
              <div className="part">
                <span className="part-dot" />
                <div>
                  <p className="part-k">Graduated columns</p>
                  <p>
                    Matched tubes with etched scales define the fall distance
                    Δy for each trial.
                  </p>
                </div>
              </div>
              <div className="part">
                <span className="part-dot" />
                <div>
                  <p className="part-k">Central release</p>
                  <p>
                    Drop the sphere on the cylinder axis, below the surface and
                    above the first timing mark.
                  </p>
                </div>
              </div>
            </div>
          </>
        }
        media={
          <ModelViewer
            src="/two_cylinder_rack_stand.glb"
            alt="Two-cylinder rack stand holding a pair of graduated cylinders"
          />
        }
      />

      {/* 10 — Procedure */}
      <Steps
        nav="Procedure"
        notes="Walk left to right, but slow down on step two: where you put the upper mark determines whether the ball is actually at terminal velocity when timing starts."
        kicker="How to run it"
        title="Five moves, one measurement."
        items={[
          {
            title: 'Level the frame',
            body: 'Flat bench; both columns vertical.',
          },
          {
            title: 'Mark the zone',
            body: 'Start below surface, stop above base.',
          },
          {
            title: 'Release centrally',
            body: 'On axis — no spin, no push.',
          },
          {
            title: 'Time the transit',
            body: 'Upper mark to lower mark is Δt.',
          },
          {
            title: 'Retrieve & repeat',
            body: 'Clean out; repeat for a mean.',
          },
        ]}
      />

      {/* 11 — Measurement plan */}
      <Slide
        nav="What we record"
        notes="Diameter is the precision-critical measurement because it enters squared. Say that out loud before moving on."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 10, textAlign: 'center' }}>
            Measurement plan
          </div>
          <h2
            className="headline"
            style={{
              textAlign: 'center',
              marginInline: 'auto',
              marginBottom: 'clamp(8px,1.4vh,14px)',
            }}
          >
            Record these six quantities.
          </h2>
          <p className="lead table-lead" style={{ fontSize: 'clamp(14px,1.6vw,18px)' }}>
            Everything else is derived. Diameter enters squared, so it deserves
            the most careful measurement.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="measure-plan">
            <Table
              columns={['Symbol', 'Quantity', 'Measured with', 'Unit']}
              rows={[
                ['d', 'Sphere diameter', 'Micrometer', 'm'],
                [
                  <>
                    ρ<sub>s</sub>
                  </>,
                  'Sphere density',
                  'Supplier certificate',
                  'kg·m⁻³',
                ],
                [
                  <>
                    ρ<sub>f</sub>
                  </>,
                  'Fluid density',
                  'Pycnometer / hydrometer',
                  'kg·m⁻³',
                ],
                ['Δy', 'Fall distance', 'Cylinder scale', 'm'],
                ['Δt', 'Transit time', 'Stopwatch / video frames', 's'],
                ['T', 'Fluid temperature', 'Thermometer', '°C'],
              ]}
              highlightRow={0}
              caption="d enters Stokes’ law squared — a 1% diameter error becomes roughly 2% in μ."
            />
          </div>
        </Reveal>
      </Slide>

      {/* 12 — Data workflow */}
      <Slide
        nav="Data workflow"
        notes="This is the bridge from raw notes to a number. Emphasise the final check: if Re is not small, the answer is not Stokes' law."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 10, textAlign: 'center' }}>
            Data extraction
          </div>
          <h2 className="headline tl-head">
            From stopwatch to viscosity.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <Timeline
            items={[
              {
                time: 'Step 01',
                title: 'Measure the constants',
                body: (
                  <>
                    Record d, ρ<sub>s</sub>, ρ<sub>f</sub>, and the marked fall
                    distance Δy before the first drop.
                  </>
                ),
              },
              {
                time: 'Step 02',
                title: 'Average the trials',
                body: 'Collect Δt₁ … Δtₙ; drop obvious outliers and use the mean Δt̄.',
              },
              {
                time: 'Step 03',
                title: 'Compute terminal velocity',
                body: (
                  <>
                    Use{' '}
                    <span className="formula-inline">vₜ = Δy / Δt̄</span> — the
                    mean smooths reaction-time scatter.
                  </>
                ),
              },
              {
                time: 'Step 04',
                title: 'Calculate μ, then verify',
                body: (
                  <>
                    Substitute into Stokes’ law, then check{' '}
                    <span className="formula-inline">
                      Re = ρ<sub>f</sub> vₜ d / μ ≪ 1
                    </span>
                    . If not, the measurement sits outside the model.
                  </>
                ),
              },
            ]}
          />
        </Reveal>
        <Reveal delay={0.16}>
          <div
            className="foot data-foot"
            style={{ textAlign: 'center', marginTop: 'clamp(18px,2.6vh,26px)' }}
          >
            One row per trial · temperature logged beside every run
          </div>
        </Reveal>
      </Slide>

      {/* 13 — Error budget */}
      <Contrast
        nav="Error budget"
        notes="Pair each risk with its control, top to bottom. The wall-confinement point is the one students forget — a narrow tube makes the fluid look more viscous than it is."
        kicker="Error budget"
        title="Where the error hides."
        left={{
          label: 'Risk',
          title: 'Four ways to bias vₜ',
          points: [
            'Parallax and reaction lag: marks read at an angle, stopwatch started late.',
            'Wall confinement: a narrow tube restricts backflow and lowers vₜ.',
            'Incomplete acceleration: timing starts before terminal speed is reached.',
            'Temperature drift: a small ΔT shifts μ between trials.',
          ],
        }}
        right={{
          label: 'Control',
          title: 'Four ways we protect it',
          points: [
            'Sight the marks at eye level and average several runs.',
            'Keep the tube-to-sphere ratio high: small sphere, wide column.',
            'Put the upper timing mark well below the fluid surface.',
            'Log fluid temperature every trial and hold ambient conditions steady.',
          ],
        }}
      />

      {/* 14 — Takeaways */}
      <Slide
        center
        nav="Takeaways"
        notes="One sentence per card. If you only get one across, make it the second — terminal velocity is an equilibrium, not an absence of motion."
      >
        <Reveal>
          <div className="kicker" style={{ marginBottom: 10 }}>
            Summary
          </div>
          <h2
            className="headline"
            style={{
              marginInline: 'auto',
              marginBottom: 'clamp(22px,3.6vh,36px)',
            }}
          >
            Three things to take away.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="takeaways">
            <div className="takeaway">
              <span className="takeaway-n">01 · THE CONCEPT</span>
              <h3>Viscosity is momentum transport</h3>
              <p>
                Dynamic μ resists shear between fluid layers; kinematic ν = μ/ρ
                tracks how fast momentum diffuses.
              </p>
            </div>
            <div className="takeaway">
              <span className="takeaway-n">02 · THE PHYSICS</span>
              <h3>Terminal velocity is an equilibrium</h3>
              <p>
                At vₜ, drag plus buoyancy equals weight. Constant speed is not
                zero force.
              </p>
            </div>
            <div className="takeaway">
              <span className="takeaway-n">03 · THE MEASUREMENT</span>
              <h3>Geometry and temperature rule the error</h3>
              <p>
                Diameter enters squared, confinement lowers vₜ, and temperature
                shifts μ. Control all three.
              </p>
            </div>
          </div>
        </Reveal>
      </Slide>

      {/* 15 — Close */}
      <Slide
        center
        nav="Questions"
        notes="Leave this up while you take questions, then move to the live apparatus demo. Invite them to time a run themselves."
      >
        <Reveal>
          <h2 className="display" style={{ marginInline: 'auto' }}>
            <span className="accent-text">Thank you.</span>
          </h2>
          <p className="subhead" style={{ marginTop: 16, marginInline: 'auto' }}>
            Questions, a live apparatus run, and the data analysis.
          </p>
          <div className="foot" style={{ marginTop: 22 }}>
            Fluid Mechanics Laboratory · Stokes’ law · dual-cylinder viscometer
          </div>
        </Reveal>
      </Slide>
    </Deck>
  );
}
