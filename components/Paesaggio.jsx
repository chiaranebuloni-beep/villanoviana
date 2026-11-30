/** Riquadro provvisorio disegnato, usato finche' non arrivano le foto vere. */
const TONI = {
  tramonto: ['#3d4a52', '#d99a5b', '#6d6a3d', '#434a28', '#262d18'],
  giorno: ['#4f86b5', '#c9dce4', '#7f8f55', '#566a35', '#31401f'],
  vigna: ['#6c93ad', '#e8d8b4', '#8d8a4c', '#5f6a31', '#333c1c'],
  cantina: ['#2c2620', '#8a6445', '#5a3f2c', '#3d2c20', '#211811'],
};

const cipresso = (x, y, h, k) => (
  <path key={k} d={`M${x} ${y} C${x - h * 0.14} ${y - h * 0.18} ${x - h * 0.1} ${y - h * 0.68} ${x} ${y - h} C${x + h * 0.1} ${y - h * 0.68} ${x + h * 0.14} ${y - h * 0.18} ${x} ${y}Z`} />
);

export default function Paesaggio({ scena = 'giorno' }) {
  const [alto, basso, c1, c2, c3] = TONI[scena] || TONI.giorno;
  const id = `cielo-${scena}`;
  return (
    <svg className="paesaggio" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={alto} /><stop offset="0.72" stopColor={basso} />
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill={`url(#${id})`} />
      <path d="M0 610 C260 520 430 600 700 560 S1180 470 1600 560 V1000 H0Z" fill={c1} />
      <g fill={c3}>{[1040, 1085, 1128, 1178, 1215, 1262].map((x, i) => cipresso(x, 600 - (i % 3) * 14, 120 + ((i * 37) % 60), i))}</g>
      <path d="M0 720 C330 640 640 740 990 670 S1420 650 1600 700 V1000 H0Z" fill={c2} />
      <path d="M0 830 C420 770 820 880 1600 790 V1000 H0Z" fill={c3} />
      <g stroke={c1} strokeWidth="5" opacity="0.5" fill="none">
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M800 770 Q ${i * 135 - 20} 860 ${i * 290 - 940} 1010`} />)}
      </g>
    </svg>
  );
}
