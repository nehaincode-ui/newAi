import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

function HomepageHeader() {
  return (
    <header style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0A4D4A 0%, #0E7A75 50%, #14A89E 100%)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background effects */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(circle at 20% 20%, rgba(212, 168, 83, 0.15) 0%, transparent 40%),
          radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.08) 0%, transparent 40%)
        `,
      }} />

      {/* Content */}
      <div className="container" style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '4rem 2rem',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(10px)',
          padding: '12px 24px',
          borderRadius: '50px',
          marginBottom: '2rem',
          border: '1px solid rgba(255, 255, 255, 0.25)',
        }}>
          <span style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: '#E8C77B',
            boxShadow: '0 0 15px rgba(232, 199, 123, 0.6)',
          }} />
          <span style={{
            color: 'white',
            fontSize: '0.9rem',
            fontWeight: '600',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
          }}>
            Complete 13-Week Program
          </span>
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          fontWeight: 800,
          fontFamily: "'Playfair Display', Georgia, serif",
          color: 'white',
          marginBottom: '0.5rem',
          lineHeight: 1.1,
          textShadow: '0 4px 30px rgba(0, 0, 0, 0.2)',
        }}>
          The Physical AI
        </h1>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 8vw, 5rem)',
          fontWeight: 800,
          fontFamily: "'Playfair Display', Georgia, serif",
          color: '#E8C77B',
          marginBottom: '1.5rem',
          lineHeight: 1.1,
          textShadow: '0 4px 30px rgba(212, 168, 83, 0.3)',
        }}>
          Handbook
        </h1>

        {/* Description with CLICKABLE links */}
        <p style={{
          fontSize: 'clamp(1.1rem, 2.5vw, 1.35rem)',
          color: 'rgba(255, 255, 255, 0.95)',
          marginBottom: '2.5rem',
          maxWidth: '750px',
          marginLeft: 'auto',
          marginRight: 'auto',
          lineHeight: 1.85,
          fontWeight: '500',
        }}>
          Master humanoid robotics from the ground up. From{' '}
          <Link to="/docs/week-01/intro" style={{
            color: '#E8C77B',
            fontWeight: '700',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}>ROS 2 fundamentals</Link>{' '}
          to cutting-edge{' '}
          <Link to="/docs/week-10/rl-gr00t" style={{
            color: '#E8C77B',
            fontWeight: '700',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}>AI integration</Link>{' '}
          — <strong style={{ color: 'white' }}>your journey starts here</strong>.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '1.25rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '4rem',
        }}>
          <Link
            to="/docs/week-01/intro"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'white',
              color: '#0A4D4A',
              padding: '1rem 2.25rem',
              borderRadius: '50px',
              fontWeight: '700',
              fontSize: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              transition: 'all 0.3s ease',
            }}>
            Start Learning →
          </Link>
          <Link
            to="/docs/hardware/guide"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'transparent',
              color: 'white',
              padding: '0.95rem 2.25rem',
              borderRadius: '50px',
              fontWeight: '700',
              fontSize: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              textDecoration: 'none',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              transition: 'all 0.3s ease',
            }}>
            Hardware Guide
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex',
          gap: '3rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          {[
            { number: '13', label: 'Weeks' },
            { number: '39+', label: 'Chapters' },
            { number: '100+', label: 'Examples' },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                fontFamily: "'Playfair Display', Georgia, serif",
                color: '#E8C77B',
                lineHeight: 1,
              }}>{stat.number}</div>
              <div style={{
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.7)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginTop: '8px',
                fontWeight: '600',
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave Divider */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        overflow: 'hidden',
        lineHeight: 0,
      }}>
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{
          display: 'block',
          width: '100%',
          height: '60px',
        }}>
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.1,118.92,156.63,69.08,321.39,56.44Z" fill="#FEFCF8"></path>
        </svg>
      </div>
    </header>
  );
}

function LearningPathway() {
  const phases = [
    {
      number: '01',
      title: 'The Nervous System',
      weeks: 'Weeks 1-5',
      description: 'Build foundational infrastructure with ROS 2 architecture, sensor fusion, and real-time control.',
      topics: ['ROS 2 Humble', 'Lidar + IMU', 'Control Systems'],
      link: '/docs/week-01/intro',
      bgColor: '#EDE9FE',
      accent: '#7C3AED',
    },
    {
      number: '02',
      title: 'The Digital Twin',
      weeks: 'Weeks 6-9',
      description: 'Create physics-accurate simulations for safe development and synthetic data generation.',
      topics: ['Gazebo', 'Isaac Sim', 'Synthetic Data'],
      link: '/docs/week-06/gazebo',
      bgColor: '#D1FAE5',
      accent: '#059669',
    },
    {
      number: '03',
      title: 'The Cognition',
      weeks: 'Weeks 10-13',
      description: 'Implement autonomous intelligence with reinforcement learning and foundation models.',
      topics: ['Deep RL', 'Kinematics', 'VLA & LLM'],
      link: '/docs/week-10/rl-gr00t',
      bgColor: '#FEE2E2',
      accent: '#DC2626',
    },
  ];

  return (
    <section style={{
      padding: '5rem 0 6rem',
      background: '#FEFCF8',
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #0E7A75, #14A89E)',
            color: 'white',
            padding: '8px 18px',
            borderRadius: '30px',
            fontSize: '0.8rem',
            fontWeight: '700',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            Curriculum
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 'clamp(1.75rem, 5vw, 3rem)',
            fontWeight: '700',
            color: '#1F2937',
            marginBottom: '0.75rem',
            lineHeight: 1.2,
          }}>
            Your Learning Journey
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#6B7280',
            maxWidth: '550px',
            margin: '0 auto',
            lineHeight: '1.75',
          }}>
            A structured program that transforms you into a confident humanoid robotics engineer.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {phases.map((phase, idx) => (
            <Link key={idx} to={phase.link} style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.3s ease',
                height: '100%',
                cursor: 'pointer',
                border: '1px solid rgba(0,0,0,0.04)',
              }}>
                {/* Header */}
                <div style={{
                  background: phase.bgColor,
                  padding: '1.75rem',
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1.25rem',
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    fontFamily: "'Playfair Display', Georgia, serif",
                    color: phase.accent,
                    opacity: 0.15,
                    lineHeight: 1,
                  }}>
                    {phase.number}
                  </div>
                  <span style={{
                    display: 'inline-block',
                    background: phase.accent,
                    color: 'white',
                    padding: '5px 12px',
                    borderRadius: '15px',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    marginBottom: '0.6rem',
                  }}>
                    {phase.weeks}
                  </span>
                  <h3 style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: '1.4rem',
                    fontWeight: '700',
                    color: '#1F2937',
                    margin: 0,
                    lineHeight: 1.3,
                  }}>
                    {phase.title}
                  </h3>
                </div>

                {/* Body */}
                <div style={{ padding: '1.5rem 1.75rem' }}>
                  <p style={{
                    color: '#6B7280',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    marginBottom: '1.25rem',
                  }}>
                    {phase.description}
                  </p>

                  {/* Topics */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    marginBottom: '1rem',
                  }}>
                    {phase.topics.map((topic, i) => (
                      <span key={i} style={{
                        background: '#F3F4F6',
                        color: '#374151',
                        padding: '5px 10px',
                        borderRadius: '6px',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                      }}>
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div style={{
                    color: phase.accent,
                    fontWeight: '700',
                    fontSize: '0.9rem',
                  }}>
                    Explore Phase →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    { icon: '📚', title: 'Comprehensive', description: 'From basics to advanced topics in 13 weeks.' },
    { icon: '🔧', title: 'Hands-On', description: 'Real hardware integration in every chapter.' },
    { icon: '🤖', title: 'AI Assistant', description: 'Get instant answers from our chatbot.' },
    { icon: '🎯', title: 'Production-Ready', description: 'Learn industry-standard patterns.' },
  ];

  return (
    <section style={{
      padding: '4rem 0 5rem',
      background: '#F5F3ED',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: 'white',
              borderRadius: '16px',
              padding: '1.75rem',
              textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
            }}>
              <div style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>{f.icon}</div>
              <h3 style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: '1.15rem',
                fontWeight: '700',
                color: '#1F2937',
                marginBottom: '0.4rem',
              }}>{f.title}</h3>
              <p style={{
                color: '#6B7280',
                fontSize: '0.9rem',
                lineHeight: 1.6,
                margin: 0,
              }}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section style={{
      padding: '5rem 0',
      background: 'linear-gradient(135deg, #1A1A2E 0%, #0F1419 100%)',
      textAlign: 'center',
    }}>
      <div className="container">
        <h2 style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
          fontWeight: '700',
          color: 'white',
          marginBottom: '0.75rem',
        }}>
          Ready to Build the Future?
        </h2>
        <p style={{
          fontSize: '1.1rem',
          color: 'rgba(255, 255, 255, 0.7)',
          maxWidth: '500px',
          margin: '0 auto 2rem',
          lineHeight: 1.75,
        }}>
          Join engineers worldwide learning humanoid robotics.
        </p>
        <Link
          to="/docs/week-01/intro"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'linear-gradient(135deg, #D4A853, #E8C77B)',
            color: '#1A1A2E',
            padding: '1rem 2.25rem',
            borderRadius: '50px',
            fontWeight: '700',
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            textDecoration: 'none',
            boxShadow: '0 10px 30px rgba(212, 168, 83, 0.35)',
          }}>
          Get Started Now →
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="The Ultimate Guide to Humanoid Robotics">
      <HomepageHeader />
      <main>
        <LearningPathway />
        <Features />
        <CTA />
      </main>
    </Layout>
  );
}
