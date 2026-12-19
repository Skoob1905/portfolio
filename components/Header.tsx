export default function Header() {
  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: '0',
          zIndex: '20',
          background: 'rgba(11,15,26,.88)',
          borderBottom: '1px solid #1E2540',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          className="hdr"
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            padding: '12px 32px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <a
            href="#home"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: '700',
              fontSize: '20px',
              color: '#FFFFFF',
            }}
          >
            <span style={{ fontFamily: "'JetBrains Mono',monospace", color: '#7AA2FF' }}>
              {'</>'}
            </span>
            Joseph
          </a>
          <nav
            className="nav"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px' }}
          >
            <a href="#home">About</a>
            <a href="#projects">Experience</a>
            <a href="#skills">Skills</a>
            <a
              href="#contact"
              style={{
                background: '#7AA2FF',
                color: '#0B0F1A',
                marginLeft: '8px',
                padding: '10px 20px',
              }}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
