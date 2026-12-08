// Text sizes follow the reader's "Aa" text-size choice inside lessons.
const T = {
  eyebrow: "text-[length:calc(0.75rem*var(--lesson-scale,1))]",
  intro: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  body: "text-[length:calc(0.875rem*var(--lesson-scale,1))]",
  tip: "text-[length:calc(0.9rem*var(--lesson-scale,1))]",
};

const SIDES = [
  {
    key: "L",
    name: "Length",
    text: "The longest side. Measure it first.",
  },
  {
    key: "W",
    name: "Width",
    text: "The middle side, shorter than the length but longer than the height.",
  },
  {
    key: "H",
    name: "Height",
    text: "The shortest side. It doesn't matter which way up the bundle sits.",
  },
];

export function MeasurementDiagram() {
  return (
    <div className="my-8 rounded-2xl border-2 border-line bg-gradient-to-br from-slate-50 via-surface to-orange-50/30 p-5 md:p-6">
      <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-ink-subtle mb-1`}>
        <span aria-hidden="true">📐 </span>How to Measure Your Bundle
      </p>
      <p className={`${T.intro} text-ink-muted mb-5`}>
        Amazon asks for three measurements: length, width and height. Its size
        tiers (Module 1) always list the longest side first, so name each side
        by its size, not by how the bundle happens to sit on the table.
      </p>

      <div className="rounded-2xl border-2 border-orange-300 bg-white p-5 flex justify-center">
        <svg
          viewBox="0 0 560 280"
          className="w-full max-w-lg h-auto"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="measurement-diagram-title"
        >
          <title id="measurement-diagram-title">
            A flat box with its three sides labelled: length is the longest side, width is the middle side and height is the shortest side.
          </title>
          {/* Top face of the box */}
          <polygon
            points="90,150 290,150 360,105 160,105"
            fill="#fed7aa"
            stroke="#c2410c"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Right face of the box */}
          <polygon
            points="290,150 360,105 360,165 290,210"
            fill="#fdba74"
            stroke="#c2410c"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Front face of the box */}
          <polygon
            points="90,150 290,150 290,210 90,210"
            fill="#fff7ed"
            stroke="#c2410c"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Length: the longest side, along the front-bottom edge */}
          <line x1="90" y1="235" x2="290" y2="235" stroke="#9a3412" strokeWidth="2" />
          <polygon points="90,235 100,230 100,240" fill="#9a3412" />
          <polygon points="290,235 280,230 280,240" fill="#9a3412" />
          <text x="190" y="260" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="15" fontWeight="700" fill="#9a3412">
            Length (longest)
          </text>

          {/* Width: the middle side, along the bottom-right diagonal */}
          <line x1="302" y1="218" x2="372" y2="173" stroke="#9a3412" strokeWidth="2" />
          <polygon points="302,218 307,209 313,217" fill="#9a3412" />
          <polygon points="372,173 361,174 367,182" fill="#9a3412" />
          <text x="384" y="210" textAnchor="start" fontFamily="ui-monospace, monospace" fontSize="15" fontWeight="700" fill="#9a3412">
            Width (middle)
          </text>

          {/* Height: the shortest side, beside the right-hand edge */}
          <line x1="385" y1="105" x2="385" y2="165" stroke="#9a3412" strokeWidth="2" />
          <polygon points="385,105 380,115 390,115" fill="#9a3412" />
          <polygon points="385,165 380,155 390,155" fill="#9a3412" />
          <text x="397" y="140" textAnchor="start" fontFamily="ui-monospace, monospace" fontSize="15" fontWeight="700" fill="#9a3412">
            Height (shortest)
          </text>
        </svg>
      </div>

      <ul className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        {SIDES.map((s) => (
          <li key={s.key} className="rounded-lg border-2 border-orange-200 bg-orange-50/60 px-4 py-3">
            <p className={`font-mono ${T.eyebrow} tracking-[0.12em] uppercase text-orange-800 mb-1`}>
              {s.key}: {s.name}
            </p>
            <p className={`${T.body} text-ink leading-relaxed`}>{s.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-lg border-l-4 border-amber-500 bg-amber-50 px-4 py-3">
        <p className={`font-mono ${T.eyebrow} tracking-[0.14em] uppercase text-amber-800 mb-1`}>
          <span aria-hidden="true">💡 </span>Measuring tip
        </p>
        <p className={`${T.tip} text-amber-900 leading-relaxed`}>
          {"Measure the bundle sealed in its polybag, exactly as it ships (no FNSKU label yet: you'll print that in Module 5). Hold a ruler or tape measure flat against each side and round up to the next whole millimetre: a reading between 21.4 and 21.5 cm becomes 21.5 cm."}
        </p>
      </div>
    </div>
  );
}
