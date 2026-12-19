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
            border: '2px solid #7A6531',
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
                Bar management platform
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
                color: '#B9B09A',
              }}
            >
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#F4ECD8' }}>
                PubMetrix Ltd
              </div>
              <div>59 Belgrave Gate</div>
              <div>Leicester, England, LE1 3HR</div>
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
                gap: '8px 16px',
                padding: '10px 16px',
                background: 'rgba(201,162,75,.10)',
                border: '1px solid #7A6531',
                borderRadius: '12px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  letterSpacing: '.06em',
                  color: '#B9B09A',
                }}
              >
                VIDEO – PUBMETRIX
              </div>
              <a
                href="https://www.youtube.com/watch?v=qCf6KdhbQ0o"
                target="_blank"
                rel="noopener"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#C9A24B',
                  color: '#0F1A14',
                  fontWeight: '600',
                  fontSize: '13px',
                  padding: '6px 14px',
                  borderRadius: '999px',
                }}
              >
                Watch on YouTube <span aria-hidden="true">↗</span>
              </a>
            </div>
            <section
              aria-label={'ReactJS / TS Developer (contractor)'}
              style={{
                background: 'rgba(255,255,255,.05)',
                border: '1px solid #2E3A31',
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
                    color: '#F4ECD8',
                  }}
                >
                  {'ReactJS / TS Developer (contractor)'}
                </h3>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#B9B09A' }}>
                  Nov 2022 – Feb 2024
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
                  color: '#E6D6A8',
                }}
              >
                <li>
                  {
                    'Designed and prototyped a Single Page Application (SPA), adhering to corporate branding and theme guidelines'
                  }
                </li>
                <li>
                  {
                    'Developed and implemented the frontend of the app to create a responsive and user-friendly interface'
                  }
                </li>
                <li>
                  {
                    'Configured and optimised networking architecture on AWS, using EC2, ECR and Amazon RDS with robust security measures'
                  }
                </li>
                <li>
                  {
                    'Established DNS management with Cloudflare, enhancing site performance and security, with caching that lowered latency by 30%'
                  }
                </li>
                <li>{'Planned and designed phase 2 of the networking architecture'}</li>
                <li>
                  {
                    'Created custom hooks for efficient API data fetching, improving data handling and component reusability and cutting redundant network requests by 40%'
                  }
                </li>
                <li>
                  {
                    'Authored comprehensive unit tests to ensure code reliability and maintain high-quality standards'
                  }
                </li>
                <li>
                  {
                    'Maintained continuous client engagement through regular feedback loops, keeping the project aligned with client expectations and requirements'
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
