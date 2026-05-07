import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Trophy, Star, Award, GraduationCap, Users, Globe,
  Microscope, BookOpen, Medal, Zap, ArrowRight, TrendingUp
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import achievementsImg from '../assets/images/Achievements.png'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Excellent Board Exam Results',
    desc: 'Our students consistently achieve outstanding results in state board examinations with numerous distinctions and top scorers every year.',
    stat: '98%',
    statLabel: 'Pass Rate',
    color: '#1a237e',
  },
  {
    icon: Trophy,
    title: 'District-Level Sports Achievements',
    desc: 'Our athletes have brought home medals and trophies from district-level competitions across cricket, athletics, kabaddi, and more.',
    stat: '25+',
    statLabel: 'Sports Titles',
    color: '#d97706',
  },
  {
    icon: Star,
    title: 'Cultural Competition Winners',
    desc: 'Students have excelled in inter-school and district cultural competitions including dance, music, drama, and fine arts.',
    stat: '50+',
    statLabel: 'Cultural Awards',
    color: '#f59e0b',
  },
  {
    icon: Microscope,
    title: 'Science Exhibition Participation',
    desc: 'Our students regularly participate in district and state-level science exhibitions, showcasing innovative projects and inventions.',
    stat: '10+',
    statLabel: 'Years Running',
    color: '#2563eb',
  },
  {
    icon: BookOpen,
    title: 'Olympiad & Talent Exam Achievements',
    desc: 'MMA students have secured top ranks in national-level olympiads, talent exams, and competitive scholarship assessments.',
    stat: '100+',
    statLabel: 'Olympiad Winners',
    color: '#dc2626',
  },
  {
    icon: Globe,
    title: 'All-Round Development',
    desc: 'Recognition for holistic development in academics, sports, arts, and community service — building well-rounded individuals.',
    stat: '1200+',
    statLabel: 'Students Shaped',
    color: '#1a237e',
  },
]

const milestones = [
  { year: '2000', event: 'School Established', icon: Award },
  { year: '2008', event: 'Higher Secondary Section Opened', icon: GraduationCap },
  { year: '2015', event: 'Smart Classroom Initiative', icon: Zap },
  { year: '2020', event: 'State Recognition for Excellence', icon: Trophy },
  { year: '2024', event: '1000+ Students Milestone', icon: Users },
]

export default function Achievements() {
  const patternRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const heroTextRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.41}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.29}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.20}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.44}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.13}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #060d30 0%, #0b1d5e 45%, #1a237e 100%)' }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '68%', height: '86%', top: '-20%', right: '-10%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.95) 0%, transparent 65%)', animation: 'float 8s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '54%', height: '66%', bottom: '-20%', left: '-10%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.58) 0%, transparent 65%)', animation: 'float2 11s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '50%', height: '62%', top: '8%', left: '22%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.75) 0%, transparent 65%)', animation: 'float3 9s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><Trophy size={12} /> Achievements</div>
          <h1>Our Achievements</h1>
          <p>Celebrating the excellence of our students in academics, sports, culture, and beyond.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Achievements</span>
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <section style={{ padding: '48px 0', background: 'var(--primary-50)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 20 }}>
            {[
              { icon: GraduationCap, value: '98%', label: 'Board Pass Rate' },
              { icon: Trophy, value: '75+', label: 'Trophies & Awards' },
              { icon: Users, value: '1200+', label: 'Students Shaped' },
              { icon: Medal, value: '150+', label: 'Olympiad Ranks' },
              { icon: TrendingUp, value: '25+', label: 'Years of Excellence' },
            ].map(({ icon: Icon, value, label }, i) => (
              <div key={label} data-animate style={{
                textAlign: 'center',
                transitionDelay: `${i * 0.08}s`,
                padding: '16px',
              }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                  <div className="icon-box icon-box-sm icon-box-light">
                    <Icon size={20} />
                  </div>
                </div>
                <div style={{ fontSize: '1.9rem', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievement photo banner */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div data-animate style={{ position: 'relative' }}>
            <ImagePlaceholder
              src={achievementsImg}
              alt="MMA School achievements ceremony"
              aspectRatio="21/6"
              style={{ boxShadow: 'var(--shadow-lg)' }}
            />
            <div style={{
              position: 'absolute', bottom: 'clamp(8px, 2vw, 20px)', left: 'clamp(10px, 3vw, 24px)', right: 'clamp(10px, 3vw, 24px)',
              display: 'flex', gap: 'clamp(6px, 2vw, 16px)', flexWrap: 'nowrap',
            }}>
              {[{ v: '98%', l: 'Pass Rate', c: '#f59e0b' }, { v: '75+', l: 'Trophies', c: '#d97706' }, { v: '150+', l: 'Olympiad Ranks', c: '#1565c0' }].map(({ v, l, c }) => (
                <div key={l} style={{ background: 'rgba(255,255,255,0.92)', borderRadius: 10, padding: 'clamp(5px, 1.5vw, 10px) clamp(8px, 2.5vw, 18px)', backdropFilter: 'blur(8px)', flex: '1 1 0', minWidth: 0 }}>
                  <div style={{ fontWeight: 900, fontSize: 'clamp(0.8rem, 3vw, 1.15rem)', color: c, lineHeight: 1 }}>{v}</div>
                  <div style={{ fontSize: 'clamp(0.5rem, 1.5vw, 0.65rem)', color: 'var(--text-muted)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><Star size={12} /> Highlights</div>
            <h2 data-animate className="section-title delay-1">
              Areas of <span className="gradient-text-green">Excellence</span>
            </h2>
            <p data-animate className="section-subtitle delay-2">
              MMA students excel across all dimensions — academics, sports, arts, and beyond.
            </p>
            <div data-animate className="divider delay-3" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {highlights.map(({ icon: Icon, title, desc, stat, statLabel, color }, i) => (
              <div key={title} data-animate style={{ transitionDelay: `${i * 0.1}s` }}>
                <div style={{
                  background: 'white',
                  borderRadius: 20,
                  padding: '32px',
                  boxShadow: 'var(--shadow-card)',
                  border: '1px solid var(--border-light)',
                  height: '100%',
                  transition: 'all 0.35s',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-7px)'; e.currentTarget.style.boxShadow = 'var(--shadow-xl)'; e.currentTarget.style.borderColor = `${color}30` }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-card)'; e.currentTarget.style.borderColor = 'var(--border-light)' }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0, right: 0,
                    width: 100, height: 100,
                    borderRadius: '0 20px 0 100%',
                    background: `${color}08`,
                  }} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                    <div style={{ width: 58, height: 58, borderRadius: 15, background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={26} color={color} />
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.75rem', fontWeight: 900, color: color, lineHeight: 1 }}>{stat}</div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{statLabel}</div>
                    </div>
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10 }}>{title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><TrendingUp size={12} /> Our Journey</div>
            <h2 data-animate className="section-title delay-1">School <span className="gradient-text">Milestones</span></h2>
            <p data-animate className="section-subtitle delay-2">A legacy of growth, excellence, and achievement since our founding.</p>
            <div data-animate className="divider delay-3" />
          </div>

          {/* Timeline keyframe animations */}
          <style>{`
            @keyframes lineDraw {
              from { transform: translateY(-50%) scaleX(0); transform-origin: left center; }
              to   { transform: translateY(-50%) scaleX(1); transform-origin: left center; }
            }
            @keyframes dotPop {
              0%   { transform: scale(0) rotate(-90deg); opacity: 0; }
              65%  { transform: scale(1.22) rotate(8deg); opacity: 1; }
              100% { transform: scale(1) rotate(0deg); opacity: 1; }
            }
            @keyframes stubGrow {
              from { transform: scaleY(0); }
              to   { transform: scaleY(1); }
            }
            @keyframes slideUp {
              from { opacity: 0; transform: translateY(18px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes slideDown {
              from { opacity: 0; transform: translateY(-18px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            @keyframes pulseGlow {
              0%, 100% { opacity: 0.55; }
              50%       { opacity: 1; }
            }
            .tl-line   { animation: lineDraw 1.2s cubic-bezier(0.4,0,0.2,1) 0.2s both; transform-origin: left center; }
            .tl-stub   { transform-origin: top center; animation: stubGrow 0.4s ease both; }
            .tl-stub-b { transform-origin: bottom center; animation: stubGrow 0.4s ease both; }
            .tl-dot    { animation: dotPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both; }
            .tl-above  { animation: slideUp 0.5s ease both; }
            .tl-below  { animation: slideDown 0.5s ease both; }
          `}</style>

          {/* Horizontal timeline wrapper — scrollable on mobile */}
          <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
            <div style={{ minWidth: 640, position: 'relative', padding: '56px 0' }}>

              {/* Horizontal connecting line — animates drawing left→right */}
              <div className="tl-line" style={{
                position: 'absolute', top: '50%', left: 0, right: 0,
                height: 3,
                background: 'linear-gradient(90deg, #1a237e 0%, #1565c0 25%, #2e7d32 50%, #d97706 75%, #dc2626 100%)',
                borderRadius: 2,
                opacity: 0.35,
              }} />

              {/* Milestones row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
                {milestones.map(({ year, event, icon: Icon }, i) => {
                  const colors = ['#1a237e', '#1565c0', '#2e7d32', '#d97706', '#dc2626']
                  const color = colors[i % colors.length]
                  const isAbove = i % 2 === 0
                  const delay = `${0.3 + i * 0.18}s`

                  return (
                    <div key={year} style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      position: 'relative',
                      flex: 1,
                    }}>
                      {/* Content above line */}
                      <div className={isAbove ? 'tl-above' : ''} style={{
                        height: 72,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: isAbove ? 'flex-end' : 'flex-start',
                        alignItems: 'center',
                        paddingBottom: isAbove ? 16 : 0,
                        paddingTop: isAbove ? 0 : 16,
                        textAlign: 'center',
                        maxWidth: 130,
                        animationDelay: delay,
                      }}>
                        {isAbove && (
                          <>
                            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: color, lineHeight: 1, marginBottom: 6 }}>{year}</span>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{event}</span>
                          </>
                        )}
                      </div>

                      {/* Vertical connector to dot */}
                      <div className="tl-stub" style={{ width: 2, height: 12, background: `${color}50`, animationDelay: `${0.25 + i * 0.18}s` }} />

                      {/* Icon dot */}
                      <div
                        className="tl-dot"
                        style={{
                          width: 54, height: 54, borderRadius: '50%',
                          background: `linear-gradient(135deg, ${color} 0%, ${color}bb 100%)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: `0 0 0 6px ${color}18, 0 8px 24px ${color}45`,
                          flexShrink: 0,
                          zIndex: 1,
                          transition: 'transform 0.3s, box-shadow 0.3s',
                          cursor: 'default',
                          animationDelay: delay,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.18)'; e.currentTarget.style.boxShadow = `0 0 0 10px ${color}25, 0 14px 32px ${color}55` }}
                        onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 0 0 6px ${color}18, 0 8px 24px ${color}45` }}
                      >
                        <Icon size={22} color="white" />
                      </div>

                      {/* Vertical connector below dot */}
                      <div className="tl-stub-b" style={{ width: 2, height: 12, background: `${color}50`, animationDelay: `${0.25 + i * 0.18}s` }} />

                      {/* Content below line */}
                      <div className={!isAbove ? 'tl-below' : ''} style={{
                        height: 72,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: !isAbove ? 'flex-start' : 'flex-end',
                        alignItems: 'center',
                        paddingTop: !isAbove ? 16 : 0,
                        paddingBottom: !isAbove ? 0 : 16,
                        textAlign: 'center',
                        maxWidth: 130,
                        animationDelay: delay,
                      }}>
                        {!isAbove && (
                          <>
                            <span style={{ fontSize: '1.5rem', fontWeight: 900, color: color, lineHeight: 1, marginBottom: 6 }}>{year}</span>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{event}</span>
                          </>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" style={{ padding: '70px 0', background: 'linear-gradient(135deg, #0d2b6b 0%, #1565c0 40%, #2e7d32 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 data-animate style={{ fontSize: '2rem', color: 'white', marginBottom: 14 }}>
            Be Part of Our Success Story
          </h2>
          <p data-animate className="delay-1" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 30, maxWidth: 480, margin: '0 auto 30px' }}>
            Join a school where excellence is a tradition and every student is celebrated.
          </p>
          <Link data-animate className="delay-2 btn btn-lg" to="/admissions" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700 }}>
            Apply Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
