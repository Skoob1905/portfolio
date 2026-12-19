const SKILLS = [
  {
    title: 'Frontend',
    colour: '#7AA2FF',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React',
      'React Remix',
      'React Native',
      'Vite',
      'LightningJS',
      'HTML5/CSS3',
      'Material UI',
    ],
  },
  {
    title: 'Backend & APIs',
    colour: '#5EE0A0',
    items: ['Node.js', 'REST APIs', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Algolia'],
  },
  {
    title: 'Cloud & DevOps',
    colour: '#FFAF2C',
    items: [
      'AWS (Lambda, S3, ECR, RDS, EC2)',
      'Azure DevOps',
      'GitHub Actions',
      'GitLab CI/CD',
      'Docker',
      'Terraform',
    ],
  },
  {
    title: 'Testing & quality',
    colour: '#FF8A65',
    items: [
      'Vitest',
      'Jest',
      'React Testing Library',
      'Unit, integration and BDD testing',
      'Peer code reviews',
      'Secure coding standards',
    ],
  },
  {
    title: 'AI-assisted SDLC',
    colour: '#C9A9FF',
    items: [
      'Claude Code',
      'Codex',
      'Custom Claude hooks',
      'Reusable context patterns (AGENTS.md, CLAUDE.md, SKILLS.md)',
      'Automated code review and test generation',
    ],
  },
];

export default function SkillsContact() {
  return (
    <>
      <div
        className="sheet"
        style={{
          position: 'relative',
          zIndex: '5',
          background: '#F6F4EF',
          borderTop: '1px solid #E3DFD5',
        }}
      >
        <div style={{ background: '#0B0F1A', color: '#FFFFFF' }}>
          <section
            id="skills"
            aria-label="Skills"
            style={{ maxWidth: '1280px', margin: '0 auto', padding: '72px 32px' }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '20px',
              }}
            >
              {SKILLS.map(({ title, colour, items }) => (
                <div
                  key={title}
                  style={{
                    flex: '0 1 calc((100% - 40px) / 3)',
                    minWidth: 'min(100%, 280px)',
                    boxSizing: 'border-box',
                    textAlign: 'center',
                    background: '#151B2E',
                    border: '1px solid #2A3350',
                    borderTop: `4px solid ${colour}`,
                    borderRadius: '16px',
                    padding: '22px 20px',
                  }}
                >
                  <h3
                    style={{
                      margin: '0 0 16px',
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontSize: '20px',
                      color: colour,
                    }}
                  >
                    {title}
                  </h3>
                  <ul
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      gap: '8px',
                      margin: '0',
                      padding: '0',
                      listStyle: 'none',
                    }}
                  >
                    {items.map((item) => (
                      <li
                        key={item}
                        style={{
                          border: '1px solid #3A456B',
                          background: 'rgba(255,255,255,.06)',
                          borderRadius: '999px',
                          padding: '6px 12px',
                          fontSize: '14px',
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
