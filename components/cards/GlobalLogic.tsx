export default function GlobalLogic() {
  return (
    <>
      <article
        className="cd"
        style={{
          position: 'sticky',
          top: '408px',
          marginBottom: '0',
          background: '#F2F2F2',
          color: '#111111',
          border: '1px solid #D9D9D9',
          borderTop: '6px solid #FF6A13',
          borderRadius: '20px',
          padding: '0 36px 36px',
          boxShadow: '0 -14px 36px rgba(0,0,0,.30),0 14px 34px rgba(0,0,0,.24)',
          display: 'flex',
          flexDirection: 'column',
        }}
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
            viewTimeline: '--s5 block',
            viewTimelineInset: 'auto calc(100vh - 528px)',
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
                  border: '1px solid #D0D0D0',
                }}
              >
                <img
                  src="/images/globallogic.png"
                  alt="GlobalLogic logo"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
            <div style={{ minWidth: '0', color: '#111111' }}>
              <span className="hd-t">{'GlobalLogic UK&I'}</span>
              <span className="hd-s" style={{ color: '#4D4D4D' }}>
                Enterprise frontend for bp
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
                color: '#4D4D4D',
              }}
            >
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#111111' }}>
                {'GlobalLogic UK&I'}
              </div>
              <div>Level 7, 2 More London Riverside</div>
              <div>London, SE1 2AP</div>
              <div>
                <a
                  href="https://www.globallogic.com/uki/"
                  target="_blank"
                  rel="noopener"
                  style={{
                    color: '#C2410C',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                  }}
                >
                  globallogic.com/uki
                </a>
              </div>
              <div>
                <a
                  href="https://www.linkedin.com/company/globallogic"
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#C2410C',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                  }}
                >
                  <img
                    src="/images/linkedin.png"
                    alt=""
                    style={{ width: '16px', height: '16px', display: 'block' }}
                  />
                  LinkedIn
                </a>
              </div>
            </div>
            <div
              style={{
                width: '100%',
                borderTop: '1px solid #D0D0D0',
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
                  color: '#4D4D4D',
                }}
              >
                REFERENCES
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>[Reference 1 name]</div>
                <div style={{ fontSize: '15px', color: '#4D4D4D', lineHeight: '1.4' }}>
                  {'[Position], GlobalLogic UK&I'}
                </div>
                <a
                  href="mailto:reference1@example.com"
                  style={{ fontSize: '15px', overflowWrap: 'anywhere', color: '#C2410C' }}
                >
                  [reference1@email.com]
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>[Reference 2 name]</div>
                <div style={{ fontSize: '15px', color: '#4D4D4D', lineHeight: '1.4' }}>
                  {'[Position], GlobalLogic UK&I'}
                </div>
                <a
                  href="mailto:reference2@example.com"
                  style={{ fontSize: '15px', overflowWrap: 'anywhere', color: '#C2410C' }}
                >
                  [reference2@email.com]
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
            <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#2B2B2B' }}>
              Delivered scalable B2B enterprise frontend solutions for bp in cross-functional agile
              squads, owning features end to end through Azure DevOps pipelines. Cut re-render
              overhead by 25% and wrote BDD and unit test suites. Winner of the David Foreman Award
              for Excellence in Consultancy, given to one consultant a year.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
                gap: '20px',
                padding: '18px 0',
                borderTop: '1px solid #D0D0D0',
                borderBottom: '1px solid #D0D0D0',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#4D4D4D',
                  }}
                >
                  TEAM SIZE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#111111',
                    lineHeight: '1.4',
                  }}
                >
                  Cross-functional agile squads
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#4D4D4D',
                  }}
                >
                  MY ROLE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#111111',
                    lineHeight: '1.4',
                  }}
                >
                  {'Software Delivery Consultant / ReactJS & TS Developer'}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#4D4D4D',
                  }}
                >
                  YEAR WORKED
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#111111',
                    lineHeight: '1.4',
                  }}
                >
                  Sep 2021 – Aug 2023
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#4D4D4D',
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
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  React
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  TypeScript
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  Azure DevOps
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  React Testing Library
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  Jest
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  BDD
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
