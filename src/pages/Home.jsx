import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, GraduationCap, Users, Award, Star,
  BookOpen, Monitor, Lightbulb, Shield, Trophy,
  CheckCircle, ChevronRight, Sparkles, Globe, Building2, ChevronDown
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import heroBg from '../assets/images/Home.png'
import studentImg from '../assets/images/Home1.png'

const stats = [
  { icon: Users, value: '1200+', label: 'Students Enrolled' },
  { icon: GraduationCap, value: '60+', label: 'Expert Faculty' },
  { icon: Award, value: '25+', label: 'Years of Excellence' },
  { icon: Trophy, value: '98%', label: 'Board Pass Rate' },
]

const highlights = [
  { icon: Award, title: 'Academic Excellence', desc: 'Consistent top results in state board examinations with distinction performers every year.' },
  { icon: Monitor, title: 'Smart Classrooms', desc: 'Technology-enabled interactive classrooms for modern, engaging learning experiences.' },
  { icon: Users, title: 'Experienced Faculty', desc: 'Dedicated and qualified teachers with years of expertise in nurturing young minds.' },
  { icon: Trophy, title: 'Sports & Culture', desc: 'District-level sports achievements and vibrant cultural programs for holistic growth.' },
  { icon: Shield, title: 'Safe Environment', desc: 'CCTV-monitored secure campus with a friendly, disciplined atmosphere for all.' },
  { icon: Globe, title: 'Value-Based Education', desc: 'Strong foundation in moral values, social responsibility, and leadership skills.' },
]

const whyChoose = [
  'Excellent Academic Performance',
  'Smart Classroom Technology',
  'Individual Student Attention',
  'Modern Laboratory Facilities',
  'Safe & Secure Campus',
  'Sports & Cultural Activities',
  'Experienced & Dedicated Staff',
  'Focus on Discipline & Values',
]

export default function Home() {
  const bgRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const dotsRef = useRef(null)
  const heroContentRef = useRef(null)
  const statsRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  /* Parallax scroll handler — direct DOM manipulation, no re-render */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (bgRef.current) bgRef.current.style.transform = `translateY(${y * 0.32}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.38}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.28}px) scale(${1 + y * 0.0002})`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.52}px) rotate(${y * 0.015}deg)`
      if (dotsRef.current) dotsRef.current.style.transform = `translateY(${y * 0.18}px)`
      if (heroContentRef.current) {
        const drift = y * 0.12
        const fade = Math.max(0, 1 - y / 520)
        heroContentRef.current.style.transform = `translateY(${drift}px)`
        heroContentRef.current.style.opacity = fade
      }
      if (statsRef.current) {
        statsRef.current.style.transform = `translateY(${y * -0.06}px)`
      }
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = `${Math.max(0, 1 - y / 120)}`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ── Hero ── */}
      <section style={{
        minHeight: 'calc(100vh - 90px)',
        background: '#03080f',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '60px 0 100px',
      }}>
        {/* Hero background image — parallax at 0.32× scroll speed */}
        <div ref={bgRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-25%',
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.25,
        }} />

        {/* ── Aurora blending layers (logo tri-color: navy · green · gold) ── */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>

          {/* NAVY BLUE zone — large ellipse, upper-right */}
          <div ref={orb1Ref} className="parallax-layer" style={{
            position: 'absolute',
            width: '90%', height: '80%',
            top: '-20%', right: '-20%',
            background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.88) 0%, rgba(13,71,161,0.40) 40%, transparent 70%)',
            animation: 'float 11s ease-in-out infinite',
          }} />

          {/* EMERALD GREEN zone — large ellipse, lower-left */}
          <div ref={orb2Ref} className="parallax-layer" style={{
            position: 'absolute',
            width: '80%', height: '75%',
            bottom: '-25%', left: '-15%',
            background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.82) 0%, rgba(27,94,32,0.32) 40%, transparent 70%)',
            animation: 'float2 14s ease-in-out infinite',
          }} />

          {/* GOLD / AMBER zone — medium ellipse, center-bottom */}
          <div ref={orb3Ref} className="parallax-layer" style={{
            position: 'absolute',
            width: '65%', height: '60%',
            bottom: '-10%', right: '8%',
            background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.78) 0%, rgba(230,81,0,0.28) 40%, transparent 70%)',
            animation: 'float3 9s ease-in-out infinite',
          }} />

          {/* Small bright gold accent — upper-left */}
          <div style={{
            position: 'absolute',
            width: 340, height: 340,
            top: 40, left: '12%',
            background: 'radial-gradient(circle, rgba(255,179,0,0.28) 0%, transparent 65%)',
            animation: 'float2 13s ease-in-out infinite',
          }} />

          {/* Minimal overlay — just enough for text readability */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.10) 50%, rgba(0,0,0,0.22) 100%)',
          }} />

          {/* Dot grid — parallax drift */}
          <div ref={dotsRef} className="parallax-layer" style={{
            position: 'absolute', inset: '-20%',
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.055) 1px, transparent 0)',
            backgroundSize: '38px 38px',
          }} />

          {/* Tri-color logo stripe */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: 4,
            background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)',
            opacity: 0.95,
          }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
          {/* Hero content — parallax drift + fade */}
          <div ref={heroContentRef} style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
            {/* Admission tag */}
            <div data-animate style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.09)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 100, padding: '8px 20px',
              marginBottom: 28, backdropFilter: 'blur(10px)',
            }}>
              <Sparkles size={14} color="#90caf9" />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.92)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                Admissions Open 2026–2027
              </span>
            </div>

            {/* Main headline */}
            <h1 data-animate className="delay-1" style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
              fontWeight: 900,
              color: 'white',
              marginBottom: 22,
              lineHeight: 1.08,
              letterSpacing: '-1.5px',
            }}>
              Empowering Young Minds<br />
              <span style={{ color: '#f59e0b', fontWeight: 700 }}>for a Brighter Tomorrow</span>
            </h1>

            <p data-animate className="delay-2" style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.72)',
              maxWidth: 620,
              margin: '0 auto 38px',
              lineHeight: 1.78,
            }}>
              Where knowledge, discipline, innovation, and values come together to shape future leaders — from foundational learning to higher secondary education.
            </p>

            {/* CTAs */}
            <div data-animate className="delay-3" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/admissions" className="btn btn-lg" style={{
                background: 'white',
                color: 'var(--primary)',
                fontWeight: 700,
                boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
              }}>
                Admissions Open <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-outline btn-lg">
                Explore Campus <ChevronRight size={18} />
              </Link>
              <Link to="/contact" className="btn btn-lg" style={{
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1.5px solid rgba(255,255,255,0.22)',
                backdropFilter: 'blur(10px)',
              }}>
                Contact Us
              </Link>
            </div>
          </div>

          {/* Stats — slight upward parallax drift */}
          <div ref={statsRef} className="parallax-layer" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
            marginTop: 70,
            maxWidth: 820,
            margin: '70px auto 0',
          }}>
            {stats.map(({ icon: Icon, value, label }, i) => {
              const statColors = ['#90caf9', '#81c784', '#ffb74d', '#90caf9']
              const statBorders = ['rgba(13,71,161,0.4)', 'rgba(27,94,32,0.4)', 'rgba(230,81,0,0.4)', 'rgba(13,71,161,0.4)']
              return (
              <div key={label} data-animate style={{
                background: 'rgba(255,255,255,0.07)',
                border: `1px solid ${statBorders[i]}`,
                borderRadius: 16,
                padding: '22px 16px',
                textAlign: 'center',
                backdropFilter: 'blur(12px)',
                transition: 'all 0.3s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.13)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                  <Icon size={24} color={statColors[i]} />
                </div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'white', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.62)', marginTop: 6, fontWeight: 500 }}>{label}</div>
              </div>
            )})}
          </div>
        </div>

        {/* Scroll indicator */}
        <div ref={scrollIndicatorRef} style={{
          position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          color: 'rgba(255,255,255,0.45)',
          animation: 'float 2.5s ease-in-out infinite',
          transition: 'opacity 0.3s',
          cursor: 'default',
        }}>
          <span style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase' }}>Scroll</span>
          <ChevronDown size={16} />
        </div>
      </section>

      {/* ── Highlights ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><Star size={12} /> Why MMA School</div>
            <h2 data-animate className="section-title delay-1">
              A School That <span className="gradient-text">Truly Cares</span>
            </h2>
            <p data-animate className="section-subtitle delay-2">
              We combine academic rigor with character development to create well-rounded individuals ready for the future.
            </p>
            <div data-animate className="divider delay-3" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="card" data-animate style={{ transitionDelay: `${i * 0.08}s` }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div className="icon-box icon-box-sm" style={{ flexShrink: 0, marginTop: 2 }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 8 }}>{title}</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose — 2-col split ── */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid-2col">
            <div className="col-text">
              <div data-animate="fade-left" className="section-tag" style={{ display: 'inline-flex' }}>
                <BookOpen size={12} /> Our Promise
              </div>
              <h2 data-animate="fade-left" className="delay-1" style={{ fontSize: '2.2rem', fontWeight: 800, margin: '14px 0 18px', lineHeight: 1.2 }}>
                Why Choose<br /><span className="gradient-text-green">MMA School?</span>
              </h2>
              <p data-animate="fade-left" className="delay-2" style={{ color: 'var(--text-muted)', marginBottom: 32, lineHeight: 1.75, fontSize: '0.95rem' }}>
                For over two decades, MMA Higher Secondary School has been a trusted institution dedicated to academic excellence and character building.
              </p>
              <div data-animate="fade-left" className="delay-3 resp-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {whyChoose.map((item) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <CheckCircle size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{item}</span>
                  </div>
                ))}
              </div>
              <div data-animate="fade-left" className="delay-4" style={{ marginTop: 32, display: 'flex', gap: 12 }}>
                <Link to="/about" className="btn btn-primary">Learn More <ArrowRight size={16} /></Link>
                <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
              </div>
            </div>
            <div data-animate="fade-right">
              <div style={{ position: 'relative', marginBottom: 16 }}>
                <ImagePlaceholder
                  src={studentImg}
                  alt="MMA School students"
                  aspectRatio="4/3"
                  style={{ boxShadow: 'var(--shadow-lg)' }}
                />
                <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, display: 'flex', gap: 10 }}>
                  {[{ v: '1200+', l: 'Students' }, { v: '98%', l: 'Pass Rate' }, { v: '25+', l: 'Years' }].map(({ v, l }) => (
                    <div key={l} style={{ flex: 1, background: 'rgba(255,255,255,0.92)', borderRadius: 10, padding: '8px 6px', textAlign: 'center', backdropFilter: 'blur(8px)' }}>
                      <div style={{ fontWeight: 900, fontSize: '0.95rem', color: 'var(--primary)', lineHeight: 1 }}>{v}</div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: 2 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { icon: BookOpen, label: 'Academic', val: 'Excellence', color: '#1a237e' },
                  { icon: Users, label: 'Expert', val: 'Teachers', color: '#f59e0b' },
                  { icon: Building2, label: 'Modern', val: 'Infrastructure', color: '#1565c0' },
                  { icon: Trophy, label: 'Award', val: 'Winning', color: '#e65100' },
                ].map(({ icon: Icon, label, val, color }) => (
                  <div key={label} style={{
                    background: 'white', borderRadius: 14, padding: '18px 14px', textAlign: 'center',
                    boxShadow: 'var(--shadow-card)', border: '1px solid var(--border-light)', transition: 'all 0.3s',
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = 'var(--shadow-xl)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow-card)' }}
                  >
                    <div style={{ width: 46, height: 46, borderRadius: 11, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                      <Icon size={22} color={color} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-primary)' }}>{label}</div>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem', color: color }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner with parallax bg ── */}
      <section className="cta-section" style={{
        background: 'linear-gradient(135deg, #060d30 0%, #0a1a5c 45%, #1565c0 100%)',
        padding: '80px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Parallax pattern — using CSS fixed bg */}
        <div style={{
          position: 'absolute', inset: '-10%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.045) 1px, transparent 0)',
          backgroundSize: '38px 38px',
          backgroundAttachment: 'fixed',
        }} />
        {/* Accent orb */}
        <div style={{
          position: 'absolute',
          width: 400, height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(46,125,50,0.12) 0%, transparent 65%)',
          top: '-100px', right: '-60px',
          animation: 'float 7s ease-in-out infinite',
        }} />
        <div className="container" style={{ position: 'relative', textAlign: 'center' }}>
          <div data-animate className="section-tag" style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.25)' }}>
            <Sparkles size={12} /> Limited Seats Available
          </div>
          <h2 data-animate className="delay-1" style={{ fontSize: '2.5rem', fontWeight: 800, color: 'white', margin: '16px 0 14px', lineHeight: 1.15 }}>
            Begin Your Journey With Us Today
          </h2>
          <p data-animate className="delay-2" style={{ color: 'rgba(255,255,255,0.75)', maxWidth: 560, margin: '0 auto 38px', fontSize: '1rem', lineHeight: 1.75 }}>
            Join the MMA family and experience world-class education with values, discipline, and excellence.
          </p>
          <div data-animate className="delay-3" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/admissions" className="btn btn-lg" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700, boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}>
              Apply for Admission <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline btn-lg">
              Book Campus Visit
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
