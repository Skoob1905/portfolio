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
            border: '2px solid #A778FF',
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
        <div
          className="cd-body"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '36px', alignItems: 'flex-start' }}
        >
          <div
            className="cd-side"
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
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: '12px',
                padding: '0 4px',
              }}
            >
              <span
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: '32px',
                  fontWeight: '700',
                  lineHeight: '1',
                  color: '#C9A9FF',
                }}
              >
                1M+
              </span>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#CDBBFF',
                }}
              >
                ACTIVE USERS
              </span>
            </div>
            <div
              className="roles"
              style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <section
                aria-label="Technical Frontend Lead"
                style={{
                  background: 'rgba(255,255,255,.07)',
                  border: '1px solid rgba(205,187,255,.35)',
                  borderRadius: '14px',
                  padding: '20px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '4px 16px',
                  }}
                >
                  <h3
                    style={{
                      margin: '0',
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontSize: '22px',
                      color: '#FFFFFF',
                    }}
                  >
                    Technical Frontend Lead
                  </h3>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#CDBBFF' }}>
                    Jan 2026 – Oct 2026
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#CDBBFF',
                  }}
                >
                  <span aria-hidden="true">✦</span>Using AI to generate code faster and review MRs
                  quicker boosting team productivity
                </div>
                <ul
                  style={{
                    margin: '0',
                    paddingLeft: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    fontSize: '16px',
                    lineHeight: '1.55',
                    color: '#E9E0FF',
                  }}
                >
                  <li>
                    Drove frontend and React / React Native architecture and delivery for
                    high-availability B2C streaming platforms
                  </li>
                  <li>Spearheaded sprint demos, showcasing the squad’s delivered work</li>
                  <li>
                    Steered ticket refinement, shaping work so the squad could pick it up with
                    confidence
                  </li>
                  <li>
                    Delegated work across the squad, coaching and unblocking engineers along the way
                  </li>
                  <li>
                    Raised testing standards to over 85% coverage, cutting regression defects by 40%
                  </li>
                </ul>
              </section>
              <section
                aria-label="Frontend TypeScript Engineer"
                style={{
                  background: 'rgba(255,255,255,.04)',
                  border: '1px solid rgba(205,187,255,.25)',
                  borderRadius: '14px',
                  padding: '20px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '4px 16px',
                  }}
                >
                  <h3
                    style={{
                      margin: '0',
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontSize: '22px',
                      color: '#FFFFFF',
                    }}
                  >
                    Frontend TypeScript Engineer
                  </h3>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: '#CDBBFF' }}>
                    Nov 2024 – Jan 2026 · Oct 2026 – Present
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#CDBBFF',
                  }}
                >
                  <span aria-hidden="true">✦</span>Using AI to generate code faster and review MRs
                  quicker boosting team productivity
                </div>
                <ul
                  style={{
                    margin: '0',
                    paddingLeft: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    fontSize: '16px',
                    lineHeight: '1.55',
                    color: '#E9E0FF',
                  }}
                >
                  <li>
                    Built React / React Native and LightningJS frontends for B2C streaming platforms
                    serving over 1,000,000 active users
                  </li>
                  <li>Created high-end frontend components built to the spec of each ticket</li>
                  <li>Wrote thorough tests, keeping strong test coverage on everything shipped</li>
                  <li>Produced well-written documentation alongside the code</li>
                  <li>Provided clear evidence of completed work on every ticket</li>
                  <li>AI-assisted workflows doubled merge request throughput</li>
                </ul>
              </section>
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
