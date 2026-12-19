export default function PubMetrix() {
  return (
    <>
      <article
        className="cd cd-sh"
        style={
          {
            '--nt': '--s5',
            position: 'sticky',
            top: '328px',
            marginBottom: '28px',
            background: 'linear-gradient(135deg,#0F1A14 0%,#070C09 100%)',
            color: '#F4ECD8',
            border: '1px solid #7A6531',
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
            viewTimeline: '--s4 block',
            viewTimelineInset: 'auto calc(100vh - 448px)',
          }}
        ></div>
        <div className="hd">
          <div className="hd-in">
            <div className="lg" style={{ '--w0': '112px', '--w1': '48px' } as React.CSSProperties}>
              <img
                src="/images/pubmetrix.png"
                alt="PubMetrix logo"
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '12px',
                  display: 'block',
                  border: '1px solid #7A6531',
                  boxSizing: 'border-box',
                }}
              />
            </div>
            <div style={{ minWidth: '0', color: '#F4ECD8' }}>
              <span className="hd-t">PubMetrix</span>
              <span className="hd-s" style={{ color: '#B9B09A' }}>
                Media analytics platform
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
                color: '#B9B09A',
              }}
            >
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#F4ECD8' }}>
                PubMetrix Ltd
              </div>
              <div>59 Belgrave Gate</div>
              <div>Leicester, England, LE1 3HR</div>
              <div>[Website]</div>
              <div>
                <a
                  href="https://www.linkedin.com/company/pubmetrix-limted/home/"
                  target="_blank"
                  rel="noopener"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#D6B25E',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                  }}
                >
                  <img
                    src="/images/linkedin.png"
                    alt=""
                    style={{ width: '16px', height: '16px', display: 'block' }}
                  />
                  PubMetrix
                </a>
              </div>
            </div>
            <div
              style={{
                width: '100%',
                borderTop: '1px solid #2E3A31',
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
                  color: '#B9B09A',
                }}
              >
                REFERENCES
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>[Reference 1 name]</div>
                <div style={{ fontSize: '15px', color: '#B9B09A', lineHeight: '1.4' }}>
                  [Position], PubMetrix Ltd
                </div>
                <a
                  href="mailto:reference1@example.com"
                  style={{ color: '#D6B25E', fontSize: '15px', overflowWrap: 'anywhere' }}
                >
                  [reference1@email.com]
                </a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                <div style={{ fontWeight: '600', fontSize: '16px' }}>[Reference 2 name]</div>
                <div style={{ fontSize: '15px', color: '#B9B09A', lineHeight: '1.4' }}>
                  [Position], PubMetrix Ltd
                </div>
                <a
                  href="mailto:reference2@example.com"
                  style={{ color: '#D6B25E', fontSize: '15px', overflowWrap: 'anywhere' }}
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
            <p style={{ margin: '0', fontSize: '17px', lineHeight: '1.6', color: '#E6D6A8' }}>
              Architected responsive B2B media analytics web applications in React and TypeScript on
              AWS. Reusable data-fetching and caching hooks cut redundant network requests by 40%,
              and Cloudflare caching lowered latency by 30%.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))',
                gap: '20px',
                padding: '18px 0',
                borderTop: '1px solid #2E3A31',
                borderBottom: '1px solid #2E3A31',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#B9B09A',
                  }}
                >
                  TEAM SIZE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#F4ECD8',
                    lineHeight: '1.4',
                  }}
                >
                  [X] people
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#B9B09A',
                  }}
                >
                  MY ROLE
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#F4ECD8',
                    lineHeight: '1.4',
                  }}
                >
                  ReactJS / TS Developer (contractor)
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '13px',
                    fontWeight: '600',
                    letterSpacing: '.06em',
                    color: '#B9B09A',
                  }}
                >
                  YEAR WORKED
                </div>
                <div
                  style={{
                    fontSize: '16px',
                    marginTop: '4px',
                    color: '#F4ECD8',
                    lineHeight: '1.4',
                  }}
                >
                  Nov 2022 – Feb 2024
                </div>
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#B9B09A',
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
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  React
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  TypeScript
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  AWS EC2
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  AWS ECR
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  AWS RDS PostgreSQL
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  Cloudflare
                </span>
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #6B5A2E',
                    borderRadius: '999px',
                    color: '#E6D6A8',
                  }}
                >
                  REST APIs
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
