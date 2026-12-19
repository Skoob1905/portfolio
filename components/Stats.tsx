export default function Stats() {
  return (
    <>
      <section style={{ background: '#16181D', color: '#FFFFFF', borderTop: '1px solid #2A2F3E' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '32px 16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
            gap: '32px',
          }}
        >
          <div>
            <div
              className="stat"
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: '40px',
                fontWeight: '700',
              }}
            >
              5+
            </div>
            <div style={{ fontSize: '15px', color: '#C9CCD6' }}>Years of commercial experience</div>
          </div>
          <div>
            <div
              className="stat"
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: '40px',
                fontWeight: '700',
              }}
            >
              1M+
            </div>
            <div style={{ fontSize: '15px', color: '#C9CCD6' }}>
              Active users on platforms I lead
            </div>
          </div>
          <div>
            <div
              className="stat"
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: '40px',
                fontWeight: '700',
              }}
            >
              50+
            </div>
            <div style={{ fontSize: '15px', color: '#C9CCD6' }}>Releases generated</div>
          </div>
        </div>
      </section>
    </>
  );
}
