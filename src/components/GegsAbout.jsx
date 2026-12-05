import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gegsEmblem from '../assets/icon/gegs-emblem.svg';
import GegsAboutMotion from '../animations/GegsAboutMotion';

const PILLARS = [
  {
    code: '01 // SILHOUETTE',
    shortLabel: '01 SILHOUETTE',
    title: 'ARCHITECTURAL TAILORING',
    body: 'Structured yet fluid cuts built to hold clean lines in motion—balancing sharp tailoring with everyday ease.',
    spec: 'Clean shoulder & drape balance',
  },
  {
    code: '02 // PRODUCTION',
    shortLabel: '02 PRODUCTION',
    title: 'SMALL-BATCH DISCIPLINE',
    body: 'Produced in intentional runs with close attention to fabric weight, seam finish, and lasting wear.',
    spec: 'Intentional limited runs',
  },
  {
    code: '03 // ATELIER',
    shortLabel: '03 ATELIER',
    title: 'FITTINGS BY APPOINTMENT',
    body: 'Every piece and bespoke commission is refined around real proportions—from ready-to-wear inspection to personal fittings.',
    spec: 'Tailored to real measurements',
  },
];

const ATELIER_SPECS = [
  { label: 'RUN CADENCE', value: 'SMALL BATCH' },
  { label: 'FIT MODEL', value: 'BESPOKE + RTW' },
  { label: 'STANDARD', value: 'CLEAN SEAMS' },
];

export default function GegsAbout() {
  const [activePillar, setActivePillar] = useState(0);
  const current = PILLARS[activePillar];


  return (
    <section
      id="about"
      aria-label="About GEGS"
      className="relative min-h-screen w-full border-t-[2.5px] border-charcoal bg-alabaster text-charcoal overflow-hidden flex flex-col justify-center"
    >
      {/* OGL Interactive Cloth Shader Backdrop */}
      <GegsAboutMotion className="absolute inset-0 z-0" />

      {/* Foreground Neo-Brutalist Atelier Layout */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-10 md:px-16 py-12 sm:py-16">
        {/* Top Metadata & Navigation Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-[2px] border-charcoal">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              to="/"
              aria-label="GEGS Home"
              className="hover:opacity-80 transition-opacity focus:outline-none"
            >
              <span
                style={{ fontFamily: "'Alex Brush', 'Dancing Script', cursive" }}
                className="text-4xl sm:text-5xl leading-none text-charcoal select-none block"
              >
                Gegs
              </span>
            </Link>

            <span className="h-5 w-[2px] bg-charcoal/25" aria-hidden="true" />

            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600 border border-charcoal" />
              <span>ABOUT THE ATELIER</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/collections"
              className="px-3.5 py-1.5 rounded-full bg-charcoal text-alabaster border-[2px] border-charcoal shadow-[3px_3px_0px_#141413] hover:bg-emerald-600 hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] font-mono text-[11px] font-extrabold tracking-[0.16em] uppercase transition-all"
            >
              ← RACK
            </Link>

            <span className="px-3.5 py-1.5 rounded-full bg-alabaster border-[2px] border-charcoal shadow-[3px_3px_0px_#141413] font-mono text-[11px] font-extrabold tracking-[0.18em] uppercase">
              CRAFT &amp; FORM
            </span>
          </div>
        </header>

        {/* Main Split Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column: Brand Manifesto */}
          <article className="lg:col-span-7 bg-alabaster/95 backdrop-blur-[2px] rounded-2xl sm:rounded-3xl border-[2.5px] border-charcoal shadow-[6px_6px_0px_#141413] p-6 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs font-extrabold tracking-[0.2em] uppercase text-emerald-700">
                  DESIGNED FOR PRESENCE
                </p>
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-charcoal/60">
                  EST. 2024
                </span>
              </div>

              <h1 className="mt-2.5 font-display text-3xl sm:text-5xl tracking-wider uppercase leading-[0.98] text-charcoal">
                TAILORED GARMENTS WITH UNMISTAKABLE STRUCTURE.
              </h1>

              <p className="mt-5 text-sm sm:text-base text-charcoal/85 leading-relaxed">
                At GEGS, we approach contemporary menswear and tailored pieces like an architectural study—pairing sharp lines, tactile fabrics, and deliberate proportions so every piece feels grounded the moment you put it on.
              </p>

              <p className="mt-3.5 text-sm sm:text-base text-charcoal/80 leading-relaxed">
                Whether you are inspecting a small-batch piece on the rack or booking a personal fitting, the focus stays the same: clean construction, honest materials, and a silhouette that speaks without noise.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t-[2px] border-charcoal/15 flex flex-col gap-6">
              {/* Compact Studio Spec Strip */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {ATELIER_SPECS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-[#FAF6EE] border-[1.5px] border-charcoal/25 px-3 py-2.5"
                  >
                    <span className="block font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase text-charcoal/60">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] sm:text-xs font-extrabold tracking-[0.1em] uppercase text-charcoal">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-4">

                <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-charcoal/65">
                  PRIVATE &amp; STUDIO CONSULTATIONS
                </span>
              </div>
            </div>
          </article>

          {/* Right Column: Emblem Monolith + Interactive Craft Pillars */}
          <aside className="lg:col-span-5 flex flex-col gap-5">
            {/* Emblem Card */}
            <div className="rounded-2xl sm:rounded-3xl border-[2.5px] border-charcoal bg-[#FAF6EE]/95 shadow-[6px_6px_0px_#141413] p-6 flex items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold tracking-[0.2em] uppercase text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  HOUSE MARK
                </span>
                <p className="mt-1 font-display text-2xl tracking-wider uppercase text-charcoal">
                  GS 
                </p>
                <p className="mt-1 font-mono text-[11px] text-charcoal/75 leading-snug">
                  Move cursor across canvas to shift cloth &amp; light.
                </p>
              </div>

              <div className="p-2.5 rounded-2xl bg-alabaster border-[2px] border-charcoal shrink-0">
                <img
                  src={gegsEmblem}
                  alt="GS Emblem"
                  className="h-14 sm:h-16 w-auto object-contain select-none contrast-200"
                />
              </div>
            </div>

            {/* Interactive Pillar Selector */}
            <div className="flex-1 rounded-2xl sm:rounded-3xl border-[2.5px] border-charcoal bg-alabaster/95 shadow-[6px_6px_0px_#141413] p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap gap-2 pb-4 border-b-[2px] border-charcoal/15">
                  {PILLARS.map((pillar, idx) => {
                    const active = idx === activePillar;
                    return (
                      <button
                        key={pillar.code}
                        type="button"
                        onClick={() => setActivePillar(idx)}
                        aria-pressed={active}
                        className={`px-3 py-1.5 rounded-full border-[2px] border-charcoal font-mono text-[10px] font-extrabold tracking-[0.14em] uppercase cursor-pointer transition-all ${
                          active
                            ? 'bg-charcoal text-alabaster shadow-[2px_2px_0px_#059669]'
                            : 'bg-[#FAF6EE] text-charcoal hover:bg-[#F3EDE0]'
                        }`}
                      >
                        {pillar.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <span className="block font-mono text-[11px] font-extrabold tracking-[0.2em] uppercase text-emerald-700">
                    {current.code}
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-[28px] tracking-wider uppercase leading-tight text-charcoal">
                    {current.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-charcoal/80 leading-relaxed">
                    {current.body}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t-[1.5px] border-charcoal/15 flex items-center justify-between font-mono text-[10px] font-extrabold tracking-[0.16em] uppercase text-charcoal/70">
                <span>PILLAR FOCUS</span>
                <span className="text-emerald-700">{current.spec}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}