export default function RubyDigital() {
  return (
    <>
      <article
        className="cd cd-sh"
        style={
          {
            '--lip': '6px',
            '--nt': '--s3',
            position: 'sticky',
            top: '168px',
            marginBottom: '28px',
            background: '#FFFFFF',
            border: '1px solid #E2DED3',
            borderTop: '6px solid #D1242F',
            borderRadius: '20px',
            padding: '0 36px 36px',
            boxShadow: '0 -14px 36px rgba(0,0,0,.30),0 14px 34px rgba(0,0,0,.24)',
            display: 'flex',
            flexDirection: 'column',
          } as React.CSSProperties
        }
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '0',
            top: '0',
            width: '1px',
            height: '120px',
            pointerEvents: 'none',
            viewTimeline: '--s2 block',
            viewTimelineInset: 'auto calc(100vh - 288px)',
          }}
        ></div>
        <div className="hd">
          <div className="hd-in">
            <div className="lg" style={{ '--w0': '176px', '--w1': '96px' } as React.CSSProperties}>
              <div
                style={{
                  boxSizing: 'border-box',
                  padding: '8px',
                  background: '#FFFFFF',
                  borderRadius: '12px',
                  border: '1px solid #E2DED3',
                }}
              >
                <img
                  src="/images/ruby-digital.png"
                  alt="Ruby Digital Services logo"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
            <div style={{ minWidth: '0', color: '#16181D' }}>
              <span className="hd-t">Ruby Digital</span>
              <span className="hd-s" style={{ color: '#4A4F5C' }}>
                Serverless Payslip SaaS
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
                color: '#4A4F5C',
              }}
            >
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#16181D' }}>
                Ruby Digital
              </div>
              <div>East Acton</div>
              <div>London</div>
              <div>[Website]</div>
              <div>[LinkedIn]</div>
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
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px 24px',
                padding: '16px 20px',
                background: '#FFF4F4',
                border: '1px solid #F0C9CC',
                borderRadius: '14px',
                boxShadow: '0 8px 22px rgba(209,36,47,.10)',
              }}
            >
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#8A1C25',
                }}
              >
                LIVE DEMO – DEV PORTAL
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '6px',
                }}
              >
                <a
                  href="https://portal-dev.mds-ce.com/"
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#D1242F',
                    color: '#FFFFFF',
                    fontWeight: '600',
                    fontSize: '15px',
                    padding: '10px 18px',
                    borderRadius: '999px',
                  }}
                >
                  {'Open the portal '}
                  <span aria-hidden="true">{'↗'}</span>
                </a>
                <div style={{ fontSize: '12.5px', lineHeight: '1.4', color: '#6B4A4D' }}>
                  Username and password must be requested
                </div>
              </div>
            </div>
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
                  color: '#D1242F',
                }}
              >
                500+
              </span>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#4A4F5C',
                }}
              >
                ACTIVE USERS
              </span>
            </div>
            <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#3A3F4B' }}>
              Independently architected, built and deployed a multitenant B2B/B2C Staff Registration
              and Payslips platform for 500+ active users. Cut initial page load by 60%, ran
              serverless microservices at 99.9% uptime and built dual-environment CI/CD pipelines.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
                gap: '20px',
                padding: '18px 0',
                borderTop: '1px solid #E2DED3',
                borderBottom: '1px solid #E2DED3',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#4A4F5C',
                  }}
                >
                  TEAM SIZE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#16181D',
                    lineHeight: '1.4',
                  }}
                >
                  Solo build
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#4A4F5C',
                  }}
                >
                  MY ROLE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#16181D',
                    lineHeight: '1.4',
                  }}
                >
                  Full Stack Serverless Developer (self-employed contractor)
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#4A4F5C',
                  }}
                >
                  YEAR WORKED
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#16181D',
                    lineHeight: '1.4',
                  }}
                >
                  Mar 2026 – Present
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#4A4F5C',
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
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  TypeScript
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  React
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  Vite
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  Node.js
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  Firebase Functions
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  Firebase Hosting
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  Algolia
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #CFCABD',
                    borderRadius: '999px',
                    color: '#3A3F4B',
                  }}
                >
                  GitHub Actions
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
