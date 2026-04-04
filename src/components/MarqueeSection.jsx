export default function MarqueeSection() {
  const items = ['Avocado', 'Mango', 'Banana', 'Pineapple', 'Lemon', 'Orange', 'Lime', 'Papaya', 'Passion Fruit', 'Guava'];

  return (
    <div style={{
      padding: '22px 0',
      borderTop: '1px solid rgba(47,93,70,0.12)',
      borderBottom: '1px solid rgba(47,93,70,0.12)',
      overflow: 'hidden',
      background: '#2F5D46',
    }}>
      <div style={{ display: 'flex', whiteSpace: 'nowrap' }} className="animate-marquee">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span key={i} style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 13,
            fontWeight: 400,
            fontStyle: 'italic',
            letterSpacing: '0.06em',
            color: 'rgba(244,241,233,0.75)',
            padding: '0 28px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 28,
          }}>
            {item}
            <span style={{
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: 'rgba(244,241,233,0.4)',
              display: 'inline-block',
              flexShrink: 0,
            }}/>
          </span>
        ))}
      </div>
    </div>
  );
}
