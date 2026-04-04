export default function Barcode({ width = 80, height = 40, className = '' }) {
  const bars = [3,1,2,1,3,2,1,2,1,3,1,2,3,1,2,1,3,2,1,3,1,2,1,2,3,1,2,1,3,2,1,2];
  let x = 0;
  const totalWidth = bars.reduce((a, b) => a + b * 1.5, 0);
  const scale = width / totalWidth;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={className}>
      {bars.map((w, i) => {
        const barWidth = w * 1.5 * scale;
        const rect = i % 2 === 0 ? (
          <rect
            key={i}
            x={x}
            y={0}
            width={barWidth - 0.3}
            height={height * 0.85}
            fill="#2F5D46"
          />
        ) : null;
        x += barWidth;
        return rect;
      })}
      <text x={width / 2} y={height} textAnchor="middle" fontSize="6" fill="#2F5D46" fontFamily="monospace">
        4 03847 29481 6
      </text>
    </svg>
  );
}
