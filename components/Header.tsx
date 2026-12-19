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
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '12px 32px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          <nav
            className="nav"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}
          >
            <a href="#home">About</a>
            <a href="#projects">Experience</a>
            <a href="#skills">Skills</a>
            <a
              href="https://www.linkedin.com/in/josephmeyrick/"
              target="_blank"
              rel="noopener"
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
