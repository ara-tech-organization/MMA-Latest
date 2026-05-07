import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Target, Eye, Heart, Users, BookOpen, Shield,
  Trophy, Lightbulb, Globe, CheckCircle, ArrowRight, Info, Quote
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import aboutImg from '../assets/images/About.png'
import aboutBg from '../assets/images/About bg.png'

const visionMission = [
  {
    icon: Eye,
    title: 'Our Vision',
    color: '#1a237e',
    text: 'To create globally competent individuals rooted in strong moral values and equipped with knowledge, innovation, and leadership skills.',
  },
  {
    icon: Target,
    title: 'Our Mission',
    color: '#f59e0b',
    text: 'To provide quality education for every student, encourage creativity and critical thinking, develop discipline and leadership, and nurture socially responsible citizens.',
  },
]

const missionPoints = [
  'Provide quality education for every student',
  'Encourage creativity, critical thinking, and innovation',
  'Develop discipline, responsibility, and leadership',
  'Prepare students for academic and personal excellence',
  'Nurture socially responsible citizens',
]

const whyChoose = [
  { icon: Trophy, text: 'Excellent Academic Performance' },
  { icon: Users, text: 'Experienced & Dedicated Teachers' },
  { icon: BookOpen, text: 'Smart Classrooms' },
  { icon: Heart, text: 'Individual Student Attention' },
  { icon: Lightbulb, text: 'Modern Laboratory Facilities' },
  { icon: Globe, text: 'Sports & Cultural Activities' },
  { icon: Shield, text: 'Safe and Friendly Campus' },
  { icon: Target, text: 'Focus on Discipline and Values' },
]

export default function About() {
  const patternRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const heroTextRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.45}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.32}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.22}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.50}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.14}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #060d30 0%, #0a1a5c 45%, #1565c0 100%)' }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '75%', height: '95%', top: '-22%', right: '-12%', background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.92) 0%, transparent 65%)', animation: 'float 10s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '60%', height: '75%', bottom: '-22%', left: '-12%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.65) 0%, transparent 65%)', animation: 'float2 12s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '42%', height: '58%', bottom: '8%', right: '18%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.62) 0%, transparent 65%)', animation: 'float3 9s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><Info size={12} /> About Us</div>
          <h1>About MMA School</h1>
          <p>Trusted, dedicated, and committed to excellence — building tomorrow's leaders today.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </div>

      {/* About Overview — logo bg fixed-attachment CSS parallax */}
      <section className="section" style={{
        position: 'relative',
        backgroundImage: `url(${aboutBg})`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}>
        {/* Overlay — white tint so text stays readable over the parallax image */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(255,255,255,0.78)',
          pointerEvents: 'none',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
            <div className="col-text">
              <div data-animate="fade-left" className="section-tag" style={{ display: 'inline-flex' }}>
                <Info size={12} /> Our Story
              </div>
              <h2 data-animate="fade-left" className="delay-1" style={{ fontSize: '2.1rem', fontWeight: 800, margin: '14px 0 20px' }}>
                A Trusted Institution<br /><span style={{ color: 'var(--accent-green)', WebkitTextFillColor: 'var(--accent-green)' }}>Built on Excellence</span>
              </h2>
              <p data-animate="fade-left" className="delay-2" style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 18 }}>
                MMA Higher Secondary School has been a trusted institution dedicated to delivering quality education with discipline and integrity. Our school focuses on creating confident, responsible, and skilled students prepared for higher education and future careers.
              </p>
              <p data-animate="fade-left" className="delay-3" style={{ fontSize: '0.95rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 28 }}>
                We believe education is not just about academic success, but also about character building, creativity, leadership, and social responsibility.
              </p>
              <Link data-animate="fade-left" className="delay-4 btn btn-primary" to="/admissions">
                Join Our Family <ArrowRight size={16} />
              </Link>
            </div>
            <div data-animate="fade-right">
              <div style={{ position: 'relative', marginBottom: 18 }}>
                <ImagePlaceholder
                  src={aboutImg}
                  alt="MMA School"
                  aspectRatio="4/3"
                  style={{ boxShadow: 'var(--shadow-lg)' }}
                />
                <div style={{ position: 'absolute', bottom: 16, left: 16, background: 'rgba(255,255,255,0.95)', borderRadius: 12, padding: '10px 18px', boxShadow: '0 4px 16px rgba(0,0,0,0.18)' }}>
                  <div style={{ fontWeight: 900, fontSize: '1.3rem', color: 'var(--primary)', lineHeight: 1 }}>25+</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>Years of Excellence</div>
                </div>
                <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(245,158,11,0.9)', borderRadius: 10, padding: '8px 14px' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'white', lineHeight: 1 }}>98%</div>
                  <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.9)', marginTop: 2 }}>Pass Rate</div>
                </div>
              </div>
              {/* Stats row */}
              <div className="resp-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { label: 'Students', value: '1200+', sub: 'Enrolled' },
                  { label: 'Teachers', value: '60+', sub: 'Experienced' },
                ].map(({ label, value, sub }) => (
                  <div key={label} style={{
                    background: 'var(--bg-secondary)', border: '1px solid var(--border)',
                    borderRadius: 14, padding: '20px 16px', textAlign: 'center', transition: 'all 0.3s',
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary-300)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none' }}
                  >
                    <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>{value}</div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: 5 }}>{label}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><Eye size={12} /> Vision & Mission</div>
            <h2 data-animate className="section-title delay-1">Our Guiding <span className="gradient-text">Principles</span></h2>
            <div data-animate className="divider delay-2" />
          </div>

          <div className="grid-2col" style={{ gap: 28, marginBottom: 48 }}>
            {visionMission.map(({ icon: Icon, title, text, color }, i) => (
              <div key={title} className="card card-row" data-animate style={{ transitionDelay: `${i * 0.1}s` }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: `${color}18`, border: `1.5px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={24} color={color} />
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 800, fontSize: '1.15rem', marginBottom: 10 }}>{title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.75 }}>{text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mission Points */}
          <div data-animate style={{
            background: 'white',
            borderRadius: 20,
            padding: 'clamp(20px, 4vw, 36px) clamp(16px, 4vw, 40px)',
            boxShadow: 'var(--shadow-card)',
            border: '1px solid var(--border-light)',
            overflow: 'hidden',
          }}>
            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: 24, textAlign: 'center' }}>Mission Statement</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 14 }}>
              {missionPoints.map((point) => (
                <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--primary-50)', borderRadius: 10, border: '1px solid var(--primary-100)' }}>
                  <CheckCircle size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section" style={{
        position: 'relative',
        backgroundImage: `url(${aboutBg})`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.80)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <div data-animate className="section-tag"><Trophy size={12} /> Why Choose Us</div>
            <h2 data-animate className="section-title delay-1">What Sets Us <span style={{ color: 'var(--accent-green)', WebkitTextFillColor: 'var(--accent-green)' }}>Apart</span></h2>
            <div data-animate className="divider delay-2" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {whyChoose.map(({ icon: Icon, text }, i) => (
              <div key={text} className="card card-row" data-animate style={{ transitionDelay: `${i * 0.07}s`, padding: '20px 22px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div className="icon-box icon-box-sm icon-box-light">
                    <Icon size={20} />
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><Quote size={12} /> Leadership</div>
            <h2 data-animate className="section-title delay-1">Messages from Our <span className="gradient-text">Leaders</span></h2>
            <div data-animate className="divider delay-2" />
          </div>
          <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
            {[
              {
                title: "Chairman's Message",
                role: 'Chairman, MMA School',
                message: '"At MMA School, we believe every child possesses unique potential waiting to be discovered. Our mission is to provide an environment where students grow academically, socially, emotionally, and morally. We strive to inspire young minds to dream big, work hard, and become responsible citizens of tomorrow."',
              },
              {
                title: "Principal's Message",
                role: 'Principal, MMA School',
                message: '"Education is the foundation for a successful future. At MMA School, we focus on nurturing curiosity, confidence, and creativity among students. With dedicated faculty members and a supportive learning atmosphere, we prepare students to face future challenges with courage and excellence."',
              },
            ].map(({ title, role, message }, i) => (
              <div key={title} className="card" data-animate style={{ transitionDelay: `${i * 0.15}s` }}>
                {/* Leader avatar — add src prop with real photo when ready */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 22 }}>
                  <ImagePlaceholder
                    width={72}
                    height={72}
                    label=""
                    borderRadius="50%"
                    style={{ flexShrink: 0, border: '3px solid var(--primary-100)', boxShadow: '0 4px 16px rgba(26,35,126,0.2)' }}
                  />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>{title.replace("'s Message", '')}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>{role}</div>
                  </div>
                  <div style={{ marginLeft: 'auto', width: 40, height: 40, borderRadius: 10, background: 'var(--primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Quote size={18} color="white" />
                  </div>
                </div>
                <p style={{
                  fontSize: '0.925rem', lineHeight: 1.8, color: 'var(--text-secondary)',
                  fontStyle: 'italic', marginBottom: 0,
                  borderLeft: '3px solid var(--primary-200)', paddingLeft: 16,
                }}>{message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
