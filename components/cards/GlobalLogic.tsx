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
          border: '2px solid #FF6A13',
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
                Business management platforms
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px', alignItems: 'flex-start' }}>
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
            <section
              aria-label={'Software Delivery Consultant'}
              style={{
                background: 'rgba(255,255,255,.6)',
                border: '1px solid #D0D0D0',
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
                    color: '#111111',
                  }}
                >
                  {'Software Delivery Consultant'}
                </h3>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#4D4D4D' }}>
                  Sep 2021 – Aug 2023
                </span>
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
                  color: '#2B2B2B',
                }}
              >
                <li>
                  {
                    'Implemented efficient state management across B2B enterprise frontends for bp, cutting re-render overhead by 25%'
                  }
                </li>
                <li>
                  {
                    'Developed custom hooks for tasks like API data fetching to streamline processes'
                  }
                </li>
                <li>
                  {
                    'Collaborated effectively as an Agile team member, participating in fortnightly sprints'
                  }
                </li>
                <li>{'Confidently presented progress and outcomes during sprint reviews'}</li>
                <li>
                  {
                    'Conducted behaviour-driven development (BDD) tests using React Testing Library for high-quality assurance'
                  }
                </li>
                <li>
                  {
                    'Engaged in regular peer programming reviews and 3 Amigo sessions to foster collaborative development'
                  }
                </li>
                <li>
                  {
                    'Used Azure DevOps (ADO) for comprehensive workflow management, including repos, retrospectives, wikis and pipelines'
                  }
                </li>
                <li>
                  {
                    'Created clear and concise documentation using Markdown to facilitate easy understanding and knowledge sharing'
                  }
                </li>
                <li>
                  {
                    'Winner of the David Foreman Award for Excellence in Consultancy, given to one consultant a year'
                  }
                </li>
              </ul>
            </section>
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
                <span
                  style={{
                    fontSize: '13px',
                    padding: '5px 12px',
                    border: '1px solid #FF6A13',
                    borderRadius: '999px',
                    color: '#2B2B2B',
                  }}
                >
                  Markdown
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
