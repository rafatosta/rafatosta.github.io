// Two families of cubic curves share a coordinate system so the ribbons
// cross at the same points on every screen, without a canvas or animation loop.
const strands = Array.from({ length: 74 }, (_, i) => {
  const t = i / 73;
  const bend = Math.sin(t * Math.PI);
  return <path key={i} d={`M-40 ${315 + 125*t}
    C180 ${450-280*t} ${240+60*t} ${-70+370*t} ${410+80*t} ${138+230*t}
    S${645+60*t} ${545-570*t} 960 ${40+185*t}`}
    strokeWidth={0.85 + 0.45*bend} opacity={0.43+0.42*bend} />;
});

const echoes = Array.from({ length: 42 }, (_, i) => {
  const t = i / 41;
  return <path key={i} d={`M-30 ${270+80*t}
    C260 ${50+300*t} 330 ${635-420*t} 545 ${300-80*t}
    S780 ${40+430*t} 960 ${170+120*t}`} />;
});

export default function Wave() {
  return (
    <svg className="wave" viewBox="0 0 900 500" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="spectrum" x1="0" y1="0" x2="900" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#13d8ad" stopOpacity="0" />
          <stop offset=".33" stopColor="#45ffd1" />
          <stop offset=".57" stopColor="#33ddea" />
          <stop offset=".83" stopColor="#5085ff" />
          <stop offset="1" stopColor="#9f7bff" />
        </linearGradient>
        <pattern id="points" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#a7d9f7" opacity=".21" />
        </pattern>
      </defs>
      <path fill="url(#points)" d="M0 0H900V500H0Z" />
      <g stroke="url(#spectrum)">
        <g opacity=".34" strokeWidth=".85">{echoes}</g>
        {strands}
      </g>
    </svg>
  );
}
