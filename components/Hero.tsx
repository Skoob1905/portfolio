export default function Hero() {
  return (
    <>
      <section
        id="home"
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#0B0F1A',
          color: '#FFFFFF',
        }}
      >
        <div aria-hidden="true" style={{ position: 'absolute', inset: '0', pointerEvents: 'none' }}>
          <div
            style={{
              position: 'absolute',
              right: '-180px',
              top: '-200px',
              width: '700px',
              height: '700px',
              borderRadius: '50%',
              background: 'radial-gradient(circle,rgba(122,162,255,.22),transparent 65%)',
            }}
          ></div>
          <div
            style={{
              position: 'absolute',
              left: '-220px',
              bottom: '-260px',
              width: '640px',
              height: '640px',
              borderRadius: '50%',
              background: 'radial-gradient(circle,rgba(199,146,234,.16),transparent 65%)',
            }}
          ></div>
          <div
            style={{
              position: 'absolute',
              inset: '0',
              backgroundImage: 'radial-gradient(rgba(230,233,242,.9) 1px,transparent 1.3px)',
              backgroundSize: '32px 32px',
              opacity: '.10',
              WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%,#000 0%,transparent 70%)',
              maskImage: 'radial-gradient(ellipse at 70% 40%,#000 0%,transparent 70%)',
            }}
          ></div>
          <svg
            viewBox="0 0 1280 760"
            preserveAspectRatio="xMidYMid slice"
            style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}
            fill="none"
            stroke="#7AA2FF"
            strokeWidth="1.5"
          >
            <g opacity=".16">
              <polygon
                points="1270,260 1160,450.5 940,450.5 830,260 940,69.5 1160,69.5"
                fill="rgba(122,162,255,.06)"
              ></polygon>
              <polygon points="1190,260 1120,381 980,381 910,260 980,139 1120,139"></polygon>
              <polygon points="1050,40 1090,110 1010,110"></polygon>
              <polygon points="90,740 290,420 490,740"></polygon>
              <polygon points="150,740 290,515 430,740"></polygon>
              <circle cx="180" cy="110" r="50"></circle>
              <circle cx="180" cy="110" r="100"></circle>
              <circle cx="180" cy="110" r="160"></circle>
              <rect
                x="560"
                y="560"
                width="150"
                height="150"
                transform="rotate(45 635 635)"
                fill="rgba(199,146,234,.06)"
                stroke="#C792EA"
              ></rect>
              <path d="M700 0L1000 760M760 0L1060 760M820 0L1120 760" opacity=".6"></path>
              <path d="M1180 640h28M1194 626v28M60 330h28M74 316v28M640 60h28M654 46v28"></path>
            </g>
          </svg>
          <div
            style={{
              position: 'absolute',
              left: '0',
              right: '0',
              bottom: '0',
              height: '120px',
              background: 'linear-gradient(transparent,#0B0F1A)',
            }}
          ></div>
        </div>
        <div
          style={{
            position: 'relative',
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '0 32px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px 40px',
            alignItems: 'flex-start',
          }}
          className="hh"
        >
          <div
            className="hgreet"
            style={{
              flex: '0 0 100%',
              paddingTop: '24px',
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: 'clamp(30px,4.2vw,52px)',
              fontWeight: '500',
              lineHeight: '1.1',
              letterSpacing: '-.02em',
              color: '#E6E9F2',
            }}
          >
            {'Hi, I’m '}
            <span
              style={{
                fontWeight: '700',
                background: 'linear-gradient(90deg,#7AA2FF 0%,#C792EA 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Joseph Meyrick
            </span>
            <span
              aria-hidden="true"
              style={{
                display: 'block',
                width: '72px',
                height: '4px',
                borderRadius: '999px',
                marginTop: '14px',
                background: 'linear-gradient(90deg,#7AA2FF,#C792EA)',
              }}
            ></span>
          </div>
          <div style={{ flex: '1 1 520px', maxWidth: '660px', minWidth: '0' }}>
            <div className="cwrap" style={{ position: 'relative', padding: '0 80px 0 0' }}>
              <div
                id="about"
                className="cwin"
                role="img"
                aria-label="Animated code window that types out a class describing Joseph: a software engineer who loves clean code, great UX and shipping."
                style={{
                  background: '#282C34',
                  border: '1px solid #181A1F',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 30px 70px rgba(0,0,0,.5)',
                  width: '100%',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 16px',
                    background: '#21252B',
                    borderBottom: '1px solid #181A1F',
                  }}
                >
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#FF6B6B',
                    }}
                  ></span>
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#FFC857',
                    }}
                  ></span>
                  <span
                    style={{
                      width: '12px',
                      height: '12px',
                      borderRadius: '50%',
                      background: '#5BD68B',
                    }}
                  ></span>
                  <span
                    style={{
                      marginLeft: '12px',
                      fontFamily: "'JetBrains Mono',monospace",
                      fontSize: '13px',
                      color: '#ABB2BF',
                    }}
                  >
                    about.ts
                  </span>
                </div>
                <div
                  className="cbox"
                  aria-hidden="true"
                  style={{
                    position: 'relative',
                    padding: '20px 22px',
                    overflowX: 'auto',
                    minHeight: '592px',
                  }}
                >
                  <span className="cuf" style={{ position: 'absolute', left: '22px', top: '22px' }}>
                    <span
                      className="cub"
                      style={{
                        display: 'block',
                        width: '2px',
                        height: '18px',
                        background: '#528BFF',
                      }}
                    ></span>
                  </span>
                  <div className="cbody">
                    <div
                      className="cl c0"
                      style={{
                        width: '31ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#C678DD' }}>{'class '}</span>
                      <span style={{ color: '#E5C07B' }}>{'Joseph '}</span>
                      <span style={{ color: '#C678DD' }}>{'extends '}</span>
                      <span style={{ color: '#E5C07B' }}>{'Engineer '}</span>
                      <span style={{ color: '#ABB2BF' }}>{'{'}</span>
                    </div>
                    <div
                      className="cl c1"
                      style={{
                        width: '15ch',
                        paddingLeft: '2ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#61AFEF' }}>constructor</span>
                      <span style={{ color: '#ABB2BF' }}>{'() {'}</span>
                    </div>
                    <div
                      className="cl c2"
                      style={{
                        width: '34ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#E06C75' }}>this</span>
                      <span style={{ color: '#ABB2BF' }}>{'.'}</span>
                      <span style={{ color: '#E06C75' }}>{'role '}</span>
                      <span style={{ color: '#56B6C2' }}>{'= '}</span>
                      <span style={{ color: '#98C379' }}>{'"Full Stack Engineer"'}</span>
                      <span style={{ color: '#ABB2BF' }}>{';'}</span>
                    </div>
                    <div
                      className="cl c3"
                      style={{
                        width: '28ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#E06C75' }}>this</span>
                      <span style={{ color: '#ABB2BF' }}>{'.'}</span>
                      <span style={{ color: '#E06C75' }}>{'specialty '}</span>
                      <span style={{ color: '#56B6C2' }}>{'= '}</span>
                      <span style={{ color: '#98C379' }}>{'"frontend"'}</span>
                      <span style={{ color: '#ABB2BF' }}>{';'}</span>
                    </div>
                    <div
                      className="cl c4"
                      style={{
                        width: '30ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#E06C75' }}>this</span>
                      <span style={{ color: '#ABB2BF' }}>{'.'}</span>
                      <span style={{ color: '#E06C75' }}>{'experience '}</span>
                      <span style={{ color: '#56B6C2' }}>{'= '}</span>
                      <span style={{ color: '#D19A66' }}>5</span>
                      <span style={{ color: '#ABB2BF' }}>{';  '}</span>
                      <span style={{ color: '#5C6370', fontStyle: 'italic' }}>{'// years'}</span>
                    </div>
                    <div
                      className="cl c5"
                      style={{
                        width: '34ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#E06C75' }}>this</span>
                      <span style={{ color: '#ABB2BF' }}>{'.'}</span>
                      <span style={{ color: '#E06C75' }}>{'loves '}</span>
                      <span style={{ color: '#56B6C2' }}>{'= '}</span>
                      <span style={{ color: '#ABB2BF' }}>{'['}</span>
                      <span style={{ color: '#98C379' }}>{'"Chess"'}</span>
                      <span style={{ color: '#ABB2BF' }}>{', '}</span>
                      <span style={{ color: '#98C379' }}>{'"fitness"'}</span>
                      <span style={{ color: '#ABB2BF' }}>];</span>
                    </div>
                    <div
                      className="cl c6"
                      style={{
                        width: '1ch',
                        paddingLeft: '2ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#ABB2BF' }}>{'}'}</span>
                    </div>
                    <div
                      className="cl c7"
                      style={{
                        width: '1ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      {' '}
                    </div>
                    <div
                      className="cl c8"
                      style={{
                        width: '13ch',
                        paddingLeft: '2ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#61AFEF' }}>build</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>idea</span>
                      <span style={{ color: '#ABB2BF' }}>{') {'}</span>
                    </div>
                    <div
                      className="cl c9"
                      style={{
                        width: '36ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#C678DD' }}>{'const '}</span>
                      <span style={{ color: '#E06C75' }}>{'tickets '}</span>
                      <span style={{ color: '#56B6C2' }}>{'= '}</span>
                      <span style={{ color: '#61AFEF' }}>{'createTickets'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'idea'}</span>
                      <span style={{ color: '#ABB2BF' }}>{');'}</span>
                    </div>
                    <div
                      className="cl c10"
                      style={{
                        width: '28ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#61AFEF' }}>{'implementWithTests'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'tickets'}</span>
                      <span style={{ color: '#ABB2BF' }}>{');'}</span>
                    </div>
                    <div
                      className="cl c11"
                      style={{
                        width: '35ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#C678DD' }}>{'return '}</span>
                      <span style={{ color: '#E06C75' }}>{'this'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'.'}</span>
                      <span style={{ color: '#61AFEF' }}>{'beginWorkflow'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'tickets'}</span>
                      <span style={{ color: '#ABB2BF' }}>{');'}</span>
                    </div>
                    <div
                      className="cl c12"
                      style={{
                        width: '1ch',
                        paddingLeft: '2ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#ABB2BF' }}>{'}'}</span>
                    </div>
                    <div
                      className="cl c13"
                      style={{
                        width: '1ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      {' '}
                    </div>
                    <div
                      className="cl c14"
                      style={{
                        width: '24ch',
                        paddingLeft: '2ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#61AFEF' }}>{'beginWorkflow'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'tickets'}</span>
                      <span style={{ color: '#ABB2BF' }}>{') {'}</span>
                    </div>
                    <div
                      className="cl c15"
                      style={{
                        width: '32ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#61AFEF' }}>{'collaborate'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'this'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'.team, '}</span>
                      <span style={{ color: '#E06C75' }}>{'tickets'}</span>
                      <span style={{ color: '#ABB2BF' }}>{');'}</span>
                    </div>
                    <div
                      className="cl c16"
                      style={{
                        width: '33ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#61AFEF' }}>{'reviewAndMentor'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'this'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'.team, grow);'}</span>
                    </div>
                    <div
                      className="cl c17"
                      style={{
                        width: '31ch',
                        paddingLeft: '4ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#C678DD' }}>{'return '}</span>
                      <span style={{ color: '#61AFEF' }}>{'mergeAndShip'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#E06C75' }}>{'this'}</span>
                      <span style={{ color: '#ABB2BF' }}>{'.team);'}</span>
                    </div>
                    <div
                      className="cl c18"
                      style={{
                        width: '1ch',
                        paddingLeft: '2ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#ABB2BF' }}>{'}'}</span>
                    </div>
                    <div
                      className="cl c19"
                      style={{
                        width: '1ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#ABB2BF' }}>{'}'}</span>
                    </div>
                    <div
                      className="cl c20"
                      style={{
                        width: '1ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      {' '}
                    </div>
                    <div
                      className="cl c21"
                      style={{
                        width: '40ch',
                        height: '24px',
                        lineHeight: '24px',
                        overflow: 'hidden',
                        whiteSpace: 'pre',
                        borderRight: '2px solid transparent',
                        boxSizing: 'content-box',
                      }}
                    >
                      <span style={{ color: '#C678DD' }}>{'new '}</span>
                      <span style={{ color: '#E5C07B' }}>Joseph</span>
                      <span style={{ color: '#ABB2BF' }}>().</span>
                      <span style={{ color: '#61AFEF' }}>build</span>
                      <span style={{ color: '#ABB2BF' }}>{'('}</span>
                      <span style={{ color: '#98C379' }}>{'"your next product"'}</span>
                      <span style={{ color: '#ABB2BF' }}>);</span>
                    </div>
                  </div>
                  <div
                    className="cl"
                    style={{
                      height: '24px',
                      lineHeight: '24px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <span className="cuo">
                      <span
                        className="cub"
                        style={{
                          display: 'block',
                          width: '2px',
                          height: '18px',
                          background: '#528BFF',
                        }}
                      ></span>
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="photo"
                style={{
                  position: 'absolute',
                  right: '0',
                  top: '12px',
                  width: '220px',
                  height: '220px',
                  borderRadius: '50%',
                  padding: '6px',
                  boxSizing: 'border-box',
                  background: '#0B0F1A',
                  border: '2px solid #7AA2FF',
                  boxShadow: '0 0 0 10px rgba(122,162,255,.12)',
                }}
              >
                <img
                  src="/images/joseph.jpg"
                  alt="Joseph Meyrick"
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: '50% 40%',
                    display: 'block',
                  }}
                />
              </div>
            </div>
          </div>
          <div
            style={{
              flex: '1 1 300px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              minWidth: '0',
              marginTop: '0',
            }}
            className="rc"
          >
            <h1
              className="h1x"
              style={{
                margin: '0',
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: '56px',
                lineHeight: '1.05',
                letterSpacing: '-.02em',
              }}
            >
              Building Full Stack at scale.
            </h1>
            <p
              style={{
                margin: '0',
                fontSize: '17px',
                lineHeight: '1.6',
                color: '#C9CCD6',
                maxWidth: '480px',
              }}
            >
              Harnessing AI tools to review, collaborate and deliver impact, shipping production
              code across every layer of the stack with:
            </p>
            <div
              className="ai-pills"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 10px', paddingTop: '4px' }}
            >
              <span
                className="ai-pill"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '38px',
                  boxSizing: 'border-box',
                  padding: '0 18px 0 36px',
                  marginLeft: '16px',
                  borderRadius: '999px',
                  background: '#1B2238',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#E6E9F2',
                  border: '1px solid #7C8CFF',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '-18px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '2.5px solid #7C8CFF',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                >
                  <img
                    src="/images/codex.png"
                    alt=""
                    style={{
                      width: '30px',
                      height: '30px',
                      display: 'block',
                      objectFit: 'contain',
                    }}
                  />
                </span>
                Codex
              </span>
              <span
                className="ai-pill"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '38px',
                  boxSizing: 'border-box',
                  padding: '0 18px 0 36px',
                  marginLeft: '16px',
                  borderRadius: '999px',
                  background: '#1B2238',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#E6E9F2',
                  border: '1px solid #D97757',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '-18px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#D97757',
                    border: '2.5px solid #D97757',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                >
                  <img
                    src="/images/claude.png"
                    alt=""
                    style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
                  />
                </span>
                Claude
              </span>
            </div>
            <p
              style={{
                margin: '0',
                fontSize: '18px',
                lineHeight: '1.6',
                color: '#E6E9F2',
                maxWidth: '480px',
              }}
            >
              I’ve spent the last 5+ years building enterprise-grade TypeScript solutions for the
              financial, recruitment and automotive industries, and more. Lately I’ve been going
              deeper into full stack and serverless technologies, taking products from the React
              interface through Node.js back ends and deploying them to serverless cloud
              architectures on Firebase. I love owning a product end to end and seeing it land in
              the hands of over a million people.
            </p>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <a
                href="https://portal-dev.mds-ce.com/login?username=demo@mds.com&password=Payslips123"
                target="_blank"
                rel="noopener"
                className="cta"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'linear-gradient(90deg,#7AA2FF 0%,#C792EA 100%)',
                  color: '#0B0F1A',
                  padding: '18px 36px',
                  borderRadius: '999px',
                  fontSize: '18px',
                  fontWeight: '700',
                }}
              >
                Explore the live demo <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div style={{ flex: '0 0 100%', padding: '14px 0 0' }}>
            <div
              className="pls"
              style={{ display: 'flex', flexWrap: 'nowrap', gap: '10px', marginTop: '0' }}
            >
              <a
                className="pl"
                href="https://github.com/Skoob1905"
                target="_blank"
                rel="noopener"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  flex: '0 0 auto',
                  whiteSpace: 'nowrap',
                  minHeight: '38px',
                  boxSizing: 'border-box',
                  padding: '0 13px 0 36px',
                  marginLeft: '14px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  fontSize: '12.5px',
                  letterSpacing: '.01em',
                  background: '#161B22',
                  border: '1px solid #3D444D',
                  color: '#F0F6FC',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '-16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '2.5px solid #3D444D',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                >
                  <img
                    src="/images/github.png"
                    alt=""
                    style={{
                      width: '36px',
                      height: '36px',
                      display: 'block',
                      objectFit: 'contain',
                      borderRadius: '50%',
                    }}
                  />
                </span>
                skoob1905
              </a>
              <a
                className="pl"
                href="https://www.linkedin.com/in/josephmeyrick/"
                target="_blank"
                rel="noopener"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  flex: '0 0 auto',
                  whiteSpace: 'nowrap',
                  minHeight: '38px',
                  boxSizing: 'border-box',
                  padding: '0 13px 0 36px',
                  marginLeft: '14px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  fontSize: '12.5px',
                  letterSpacing: '.01em',
                  background: '#0A66C2',
                  border: '1px solid #4F9BE3',
                  color: '#FFFFFF',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '-16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '2.5px solid #4F9BE3',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                >
                  <img
                    src="/images/linkedin.png"
                    alt=""
                    style={{
                      width: '28px',
                      height: '28px',
                      display: 'block',
                      objectFit: 'contain',
                      borderRadius: '3px',
                    }}
                  />
                </span>
                josephmeyrick
              </a>
              <a
                className="pl"
                href="https://www.chess.com/member/therealmezza"
                target="_blank"
                rel="noopener"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  flex: '0 0 auto',
                  whiteSpace: 'nowrap',
                  minHeight: '38px',
                  boxSizing: 'border-box',
                  padding: '0 13px 0 36px',
                  marginLeft: '14px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  fontSize: '12.5px',
                  letterSpacing: '.01em',
                  background: '#312E2B',
                  border: '1px solid #81B64C',
                  color: '#FFFFFF',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '-16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '2.5px solid #81B64C',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                >
                  <img
                    src="/images/chess.png"
                    alt=""
                    style={{
                      width: '32px',
                      height: '32px',
                      display: 'block',
                      objectFit: 'contain',
                      borderRadius: '0',
                    }}
                  />
                </span>
                TheRealMezza
              </a>
              <a
                className="pl"
                href="mailto:joseph@rubyDigital.uk"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  flex: '0 0 auto',
                  whiteSpace: 'nowrap',
                  minHeight: '38px',
                  boxSizing: 'border-box',
                  padding: '0 13px 0 36px',
                  marginLeft: '14px',
                  borderRadius: '999px',
                  fontWeight: '600',
                  fontSize: '12.5px',
                  letterSpacing: '.01em',
                  background: '#7AA2FF',
                  border: '1px solid #A9C1FF',
                  color: '#0B0F1A',
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    left: '-16px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: '#FFFFFF',
                    border: '2.5px solid #A9C1FF',
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0,0,0,.35)',
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0B0F1A"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
                    <path d="M3.5 7l8.5 6.5L20.5 7"></path>
                  </svg>
                </span>
                Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
