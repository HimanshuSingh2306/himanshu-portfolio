// Repeated contours give the monogram depth without a canvas or WebGL runtime.
export function Blueprint() {
  const outline = "M-145 -137H-63V-39H63V-137H145V137H63V39H-63V137H-145Z";
  return (
    <svg viewBox="-270 -255 540 510" className="blueprint" aria-hidden>
      <defs>
        <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M32 0H0V32"
            stroke="currentColor"
            opacity=".18"
            fill="none"
          />
        </pattern>
        <radialGradient id="fade">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="soft">
          <rect x="-270" y="-255" width="540" height="510" fill="url(#fade)" />
        </mask>
        <linearGradient id="face" x2="1" y2=".8">
          <stop stopColor="var(--accent)" stopOpacity=".45" />
          <stop offset=".6" stopColor="var(--accent)" stopOpacity=".06" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity=".32" />
        </linearGradient>
      </defs>
      <rect
        x="-270"
        y="-255"
        width="540"
        height="510"
        fill="url(#grid)"
        mask="url(#soft)"
      />
      <g stroke="currentColor" fill="none" opacity=".38" strokeWidth=".8">
        <circle r="211" strokeDasharray="4 6" />
        <circle r="177" />
        <path
          d="M-250 0H250M0 -245V245M-225 130L225 -130M-225 -130L225 130"
          strokeDasharray="6 5"
        />
        {[-1, 1].flatMap((i) =>
          [-1, 1].map((j) => (
            <path
              key={i + ":" + j}
              transform={"translate(" + i * 198 + " " + j * 190 + ")"}
              d="M-7 0H7M0 -7V7"
              strokeWidth="2"
            />
          )),
        )}
      </g>
      <g
        transform="matrix(.866 -.5 0 1 31 17)"
        stroke="currentColor"
        strokeLinejoin="round"
      >
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            transform={"translate(" + -i * 3 + " " + -i * 3 + ")"}
            d={outline}
            fill="var(--canvas)"
            fillOpacity={i === 0 ? 1 : 0.13}
            strokeWidth="1.35"
          />
        ))}
        <path
          d={outline}
          transform="translate(-69 -69)"
          fill="var(--canvas)"
          fillOpacity=".82"
        />
        <path
          d={outline}
          transform="translate(-69 -69)"
          fill="url(#face)"
          strokeWidth="2.6"
        />
      </g>
      {[
        [0, -211],
        [183, 105],
        [-183, 105],
        [0, 211],
      ].map(([x, y]) => (
        <circle key={x + ":" + y} cx={x} cy={y} r="3" fill="currentColor" />
      ))}
    </svg>
  );
}
