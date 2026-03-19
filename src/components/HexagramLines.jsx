// Renders the 6 lines of a hexagram (top = line 6, bottom = line 1)
export default function HexagramLines({ lines, size = 'md' }) {
  const w = size === 'sm' ? 48 : 64;
  const h = size === 'sm' ? 5 : 7;
  const gap = size === 'sm' ? 3 : 4;
  const segW = (w - gap * 3) / 2;

  return (
    <svg
      width={w}
      height={(h + 5) * 6 - 5}
      viewBox={`0 0 ${w} ${(h + 5) * 6 - 5}`}
      aria-hidden="true"
    >
      {[...lines].reverse().map((val, ri) => {
        const i = 5 - ri; // actual line index
        const y = ri * (h + 5);
        const isYang = val === 7 || val === 9;
        const changing = val === 6 || val === 9;
        const color = changing
          ? (val === 9 ? '#facc15' : '#f87171')
          : '#d4a843';

        return (
          <g key={i}>
            {isYang ? (
              <rect x={0} y={y} width={w} height={h} fill={color} rx={1} />
            ) : (
              <>
                <rect x={0} y={y} width={segW} height={h} fill={color} rx={1} />
                <rect x={w - segW} y={y} width={segW} height={h} fill={color} rx={1} />
              </>
            )}
            {changing && (
              <text
                x={w + 6}
                y={y + h - 1}
                fontSize={h + 1}
                fill={val === 9 ? '#facc15' : '#f87171'}
                fontFamily="monospace"
              >
                {val === 9 ? '○' : '×'}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
