export default function SkillsContact() {
  return (
    <>
      <div
        style={{
          position: 'relative',
          zIndex: '5',
          marginTop: 'calc(-100vh - 28px)',
          minHeight: '100vh',
          background: '#F6F4EF',
          borderRadius: '28px 28px 0 0',
          boxShadow: '0 -18px 40px rgba(0,0,0,.18)',
        }}
      >
        <section
          id="skills"
          style={{ maxWidth: '1120px', margin: '0 auto', padding: '72px 32px 40px' }}
        >
          <h2
            style={{
              margin: '0 0 40px',
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: '40px',
              letterSpacing: '-.01em',
            }}
          >
            Skills
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
              gap: '32px',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: '18px',
                }}
              >
                Frontend
              </h3>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.6', color: '#2B2B2B' }}>
                TypeScript, JavaScript (ES6+), React, React Remix, React Native, Vite, LightningJS,
                HTML5/CSS3, Material UI
              </p>
            </div>
            <div>
              <h3
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: '18px',
                }}
              >
                {'Backend & APIs'}
              </h3>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.6', color: '#2B2B2B' }}>
                Node.js, REST APIs, GraphQL, PostgreSQL, MongoDB, Firebase, Algolia
              </p>
            </div>
            <div>
              <h3
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: '18px',
                }}
              >
                {'Cloud & DevOps'}
              </h3>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.6', color: '#2B2B2B' }}>
                AWS (Lambda, S3, ECR, RDS, EC2), Azure DevOps, GitHub Actions, GitLab CI/CD, Docker,
                Terraform
              </p>
            </div>
            <div>
              <h3
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: '18px',
                }}
              >
                {'Testing & quality'}
              </h3>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.6', color: '#2B2B2B' }}>
                Vitest, Jest, React Testing Library, unit, integration and BDD testing, peer code
                reviews, secure coding standards
              </p>
            </div>
            <div>
              <h3
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: '18px',
                }}
              >
                AI-assisted SDLC
              </h3>
              <p style={{ margin: '0', fontSize: '16px', lineHeight: '1.6', color: '#2B2B2B' }}>
                Claude Code, Codex, custom Claude hooks, reusable context patterns (AGENTS.md,
                CLAUDE.md, SKILLS.md), automated code review and test generation
              </p>
            </div>
          </div>
        </section>
        <section
          id="contact"
          style={{ maxWidth: '1120px', margin: '0 auto', padding: '72px 32px 96px' }}
        >
          <div
            style={{
              background: '#C2410C',
              color: '#FFFFFF',
              borderRadius: '20px',
              padding: '56px 40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              alignItems: 'flex-start',
            }}
          >
            <h2 style={{ margin: '0', fontFamily: "'Space Grotesk',sans-serif", fontSize: '40px' }}>
              Let’s work together
            </h2>
            <p style={{ margin: '0', fontSize: '18px', lineHeight: '1.6', maxWidth: '560px' }}>
              Open to senior frontend and full stack engineering opportunities. Get in touch to talk
              about your next build.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '6px' }}>
              <a
                href="mailto:joseph@rubyDigital.uk"
                style={{
                  background: '#FFFFFF',
                  color: '#111111',
                  padding: '14px 26px',
                  borderRadius: '999px',
                  fontWeight: '600',
                }}
              >
                joseph@rubyDigital.uk
              </a>
              <a
                href="https://github.com/Skoob1905"
                style={{
                  border: '1.5px solid #FFFFFF',
                  color: '#FFFFFF',
                  padding: '12px 26px',
                  borderRadius: '999px',
                  fontWeight: '600',
                }}
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/josephmeyrick/"
                style={{
                  border: '1.5px solid #FFFFFF',
                  color: '#FFFFFF',
                  padding: '12px 26px',
                  borderRadius: '999px',
                  fontWeight: '600',
                }}
              >
                LinkedIn
              </a>
              <a
                href="https://www.chess.com/member/therealmezza"
                style={{
                  border: '1.5px solid #FFFFFF',
                  color: '#FFFFFF',
                  padding: '12px 26px',
                  borderRadius: '999px',
                  fontWeight: '600',
                }}
              >
                Chess.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
