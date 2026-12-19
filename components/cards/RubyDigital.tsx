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
            border: '2px solid #D1242F',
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
                  src="/images/mds.png"
                  alt="MDS Construction & Engineering logo"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
            <div style={{ minWidth: '0', color: '#16181D' }}>
              <span className="hd-t">MDS Constructions</span>
              <span className="hd-s" style={{ color: '#4A4F5C' }}>
                Employee Document & Payslips platform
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
                color: '#4A4F5C',
              }}
            >
              <div style={{ fontWeight: '600', fontSize: '16px', color: '#16181D' }}>
                {'MDS Construction & Engineering'}
              </div>
              <div>Unit G12A, Chadwell Heath Industrial Park</div>
              <div>RM8 1SL</div>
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
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '6px',
                }}
              >
                <a
                  href="https://portal-dev.mds-ce.com/login?username=demo@mds.com&password=Payslips123"
                  target="_blank"
                  rel="noopener"
                  className="pl"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#D1242F',
                    color: '#FFFFFF',
                    fontWeight: '700',
                    fontSize: '17px',
                    padding: '15px 32px',
                    margin: '8px 0',
                    boxShadow: '0 0 0 4px rgba(209,36,47,.18), 0 10px 28px rgba(209,36,47,.45)',
                    borderRadius: '999px',
                  }}
                >
                  {'Explore the live demo'}
                </a>
              </div>
            </div>

            <section
              aria-label={'Full Stack Serverless Developer'}
              style={{
                background: 'rgba(22,24,29,.04)',
                border: '1px solid #E2DED3',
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
                    color: '#16181D',
                  }}
                >
                  {'Full Stack Serverless Developer'}
                </h3>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#4A4F5C' }}>
                  Mar 2026 – Present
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
                  color: '#3A3F4B',
                }}
              >
                <li>
                  <strong>{'CI/CD & Environments:'}</strong>
                  {
                    ' Created two separate environments (pre-prod and prod) with automated secrets management, separate databases and backends, and built dual-environment CI/CD pipelines.'
                  }
                </li>
                <li>
                  <strong>{'Serverless Backend Architecture:'}</strong>
                  {
                    ' Built and deployed scalable serverless microservices using Google Firebase (Functions, Hosting and Storage) to achieve high availability (99.9% uptime) with zero server management overhead across dev and production environments for live UAT.'
                  }
                </li>
                <li>
                  <strong>{'Email Automation & Campaigns:'}</strong>
                  {
                    ' Configured secure SMTP credentials and automated custom email triggers via cloud functions for transactional messaging and user notifications.'
                  }
                </li>
                <li>
                  <strong>{'Testing & Reliability:'}</strong>
                  {
                    ' Implemented automated test coverage for cloud functions and frontend UI components to ensure seamless end-to-end data pipelines.'
                  }
                </li>
                <li>
                  <strong>{'Search & Data Querying:'}</strong>
                  {
                    ' Integrated Algolia for high-speed, dynamic indexing and fast full-text data querying across the application, creating replica indices for each collection in the NoSQL DB.'
                  }
                </li>
                <li>
                  <strong>{'Modern Frontend Stack:'}</strong>
                  {
                    ' Developed responsive, fast-loading user interfaces using Vite, TypeScript and React to optimise developer workflow and build performance, cutting initial page load by 60%.'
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
                  Firebase Storage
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
                  SMTP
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
