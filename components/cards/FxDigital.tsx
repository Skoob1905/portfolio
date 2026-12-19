export default function FxDigital() {
  return (
    <>
      <article
        className="cd cd-sh"
        style={
          {
            '--lip': '6px',
            '--nt': '--s2',
            position: 'sticky',
            top: '88px',
            marginBottom: '28px',
            background: 'linear-gradient(135deg,#240B52 0%,#12072B 100%)',
            color: '#FFFFFF',
            border: '1px solid #8859FF',
            borderTop: '6px solid #A778FF',
            borderRadius: '20px',
            padding: '0 36px 36px',
            boxShadow: '0 -14px 36px rgba(0,0,0,.30),0 14px 34px rgba(0,0,0,.24)',
            display: 'flex',
            flexDirection: 'column',
          } as React.CSSProperties
        }
      >
        <div className="hd">
          <div className="hd-in">
            <div className="lg" style={{ '--w0': '112px', '--w1': '48px' } as React.CSSProperties}>
              <img
                src="/images/fx-digital.png"
                alt="FX Digital logo"
                style={{
                  width: '100%',
                  height: 'auto',
                  aspectRatio: '1 / 1',
                  borderRadius: '12px',
                  display: 'block',
                }}
              />
            </div>
            <div style={{ minWidth: '0', color: '#FFFFFF' }}>
              <span className="hd-t">FX Digital</span>
              <span className="hd-s" style={{ color: '#CDBBFF' }}>
                Streaming Platforms for Connected TV
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px', alignItems: 'flex-start' }}>
          <div
            style={{
              flex: '0 0 220px',
              maxWidth: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              alignItems: 'flex-start',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                fontSize: '15px',
                lineHeight: '1.4',
                color: '#CDBBFF',
              }}
            >
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#FFFFFF' }}>
                FX Digital
              </div>
              <div>Classic House, 174-180 Old Street</div>
              <div>London, EC1V 9BP</div>
              <div>
                <a
                  href="https://www.fxdigital.uk"
                  target="_blank"
                  rel="noopener"
                  style={{
                    color: '#CDBBFF',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                  }}
                >
                  fxdigital.uk
                </a>
              </div>
              <div>
                <a
                  href="https://www.linkedin.com/company/wearefxdigital/"
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#CDBBFF',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                  }}
                >
                  <img
                    src="/images/linkedin.png"
                    alt=""
                    style={{ width: '16px', height: '16px', display: 'block' }}
                  />
                  FX Digital
                </a>
              </div>
            </div>
            <div
              style={{
                width: '100%',
                borderTop: '1px solid rgba(255,255,255,.2)',
                paddingTop: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#CDBBFF',
                }}
              >
                REFERENCES
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>Matt Duhig</div>
                <div style={{ fontSize: '15px', color: '#CDBBFF', lineHeight: '1.4' }}>
                  Director
                </div>
                <a
                  href="mailto:matt@fxdigital.uk"
                  style={{ fontSize: '15px', overflowWrap: 'anywhere', color: '#18BBFE' }}
                >
                  matt@fxdigital.uk
                </a>
                <a
                  href="https://www.linkedin.com/in/matthewduhig"
                  target="_blank"
                  rel="noopener"
                  style={{
                    fontSize: '15px',
                    color: '#18BBFE',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <img
                    src="/images/linkedin.png"
                    alt=""
                    width="18"
                    height="18"
                    style={{ display: 'block', borderRadius: '3px' }}
                  />
                  LinkedIn
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>Morgan Henry</div>
                <div style={{ fontSize: '15px', color: '#CDBBFF', lineHeight: '1.4' }}>
                  Engineering Director
                </div>
                <a
                  href="mailto:morgan@fxdigital.uk"
                  style={{ fontSize: '15px', overflowWrap: 'anywhere', color: '#18BBFE' }}
                >
                  morgan@fxdigital.uk
                </a>
                <a
                  href="https://www.linkedin.com/in/morgan-henry-218159/"
                  target="_blank"
                  rel="noopener"
                  style={{
                    fontSize: '15px',
                    color: '#18BBFE',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <img
                    src="/images/linkedin.png"
                    alt=""
                    width="18"
                    height="18"
                    style={{ display: 'block', borderRadius: '3px' }}
                  />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div
            style={{
              flex: '1 1 360px',
              minWidth: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#E9E0FF' }}>
              Leading frontend and React / React Native architecture and delivery for
              high-availability B2C streaming platforms serving over 1,000,000 active users.
              AI-assisted workflows doubled merge request throughput, and the testing standards I
              set reached over 85% coverage and cut regression defects by 40%.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
                gap: '20px',
                padding: '18px 0',
                borderTop: '1px solid rgba(255,255,255,.2)',
                borderBottom: '1px solid rgba(255,255,255,.2)',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#CDBBFF',
                  }}
                >
                  TEAM SIZE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#FFFFFF',
                    lineHeight: '1.4',
                  }}
                >
                  Squad of 6 engineers
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#CDBBFF',
                  }}
                >
                  MY ROLE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#FFFFFF',
                    lineHeight: '1.4',
                  }}
                >
                  Technical Project Lead (React / React Native), previously Frontend TypeScript
                  Engineer
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#CDBBFF',
                  }}
                >
                  YEAR WORKED
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#FFFFFF',
                    lineHeight: '1.4',
                  }}
                >
                  Nov 2024 – Present
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#CDBBFF',
                  marginBottom: '10px',
                }}
              >
                {'SKILLS & TECHNOLOGIES'}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  TypeScript
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  React
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  React Native
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  LightningJS
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  Vitest
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  GitLab CI/CD
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  Claude Code
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #8859FF',
                    borderRadius: '999px',
                    color: '#E9E0FF',
                  }}
                >
                  AGENTS.md / CLAUDE.md / SKILLS.md
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
