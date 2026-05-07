import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Monitor, FlaskConical, Laptop, BookOpen, Dumbbell,
  Bus, Camera, Leaf, Building2, ArrowRight, Wifi, ShieldCheck
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import facilitiesImg from '../assets/images/Facilities.png'

const facilities = [
  {
    icon: Monitor,
    title: 'Smart Classrooms',
    desc: 'Technology-enabled classrooms with interactive digital boards, projectors, and multimedia tools for engaging learning experiences.',
    color: '#1565c0',
  },
  {
    icon: FlaskConical,
    title: 'Science Laboratories',
    desc: 'Well-equipped Physics, Chemistry, and Biology labs with modern instruments for hands-on practical experiments.',
    color: '#d97706',
  },
  {
    icon: Laptop,
    title: 'Computer Lab',
    desc: 'Advanced computer labs with modern systems, high-speed internet facilities, and up-to-date software tools.',
    color: '#2563eb',
  },
  {
    icon: BookOpen,
    title: 'Library',
    desc: 'A rich collection of academic books, reference materials, journals, and digital resources for in-depth learning.',
    color: '#f59e0b',
  },
  {
    icon: Dumbbell,
    title: 'Sports Facilities',
    desc: 'Encouraging physical fitness through both indoor and outdoor sports activities with dedicated coaching staff.',
    color: '#dc2626',
  },
  {
    icon: Bus,
    title: 'Transportation',
    desc: 'Safe, reliable, and comfortable transportation facilities covering all nearby areas for student convenience.',
    color: '#0891b2',
  },
  {
    icon: Camera,
    title: 'CCTV & Safety',
    desc: 'Campus-wide security monitoring with CCTV surveillance ensuring a safe, secure environment for all students.',
    color: '#1a237e',
  },
  {
    icon: Leaf,
    title: 'Clean & Green Campus',
    desc: 'A peaceful, eco-friendly campus environment with lush greenery that fosters effective learning and wellbeing.',
    color: '#f59e0b',
  },
]

const additionalFacilities = [
  { icon: Wifi, label: 'High-Speed Internet' },
  { icon: ShieldCheck, label: 'First Aid Room' },
  { icon: Building2, label: 'Assembly Hall' },
  { icon: Monitor, label: 'Audio-Visual Room' },
]

export default function Facilities() {
  const patternRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const heroTextRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.42}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.33}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.21}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.46}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.12}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #060d30 0%, #0d2b6b 45%, #1565c0 100%)' }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '72%', height: '92%', top: '-20%', right: '-14%', background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.92) 0%, transparent 65%)', animation: 'float 9s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '58%', height: '70%', bottom: '-20%', left: '-10%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.62) 0%, transparent 65%)', animation: 'float2 11s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '36%', height: '50%', top: '18%', left: '28%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.60) 0%, transparent 65%)', animation: 'float3 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><Building2 size={12} /> Facilities</div>
          <h1>Our Campus Facilities</h1>
          <p>State-of-the-art infrastructure designed to provide the best learning environment for every student.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Facilities</span>
          </div>
        </div>
      </div>

      {/* Campus photo banner */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div data-animate style={{ position: 'relative' }}>
            <ImagePlaceholder
              src={facilitiesImg}
              alt="MMA School campus"
              aspectRatio="21/7"
              style={{ boxShadow: 'var(--shadow-lg)' }}
            />
            <div style={{ position: 'absolute', bottom: 20, right: 24 }}>
              <div style={{ background: 'rgba(255,255,255,0.92)', borderRadius: 12, padding: '10px 18px', backdropFilter: 'blur(8px)' }}>
                <div style={{ fontWeight: 800, fontSize: '0.85rem', color: 'var(--primary)' }}>MMA Higher Secondary School</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>Pappanadu, Thanjavur District</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><Building2 size={12} /> Infrastructure</div>
            <h2 data-animate className="section-title delay-1">
              World-Class <span className="gradient-text-green">Facilities</span>
            </h2>
            <p data-animate className="section-subtitle delay-2">
              Every facility at MMA School is carefully maintained and upgraded to ensure students have the best resources available.
            </p>
            <div data-animate className="divider delay-3" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 28 }}>
            {facilities.map(({ icon: Icon, title, desc, color }, i) => (
              <div key={title} data-animate style={{ transitionDelay: `${i * 0.07}s` }}>
                <div style={{
                  background: 'white',
                  borderRadius: 20,
                  padding: '32px 28px',
                  boxShadow: 'var(--shadow-card)',
                  border: '1px solid var(--border-light)',
                  height: '100%',
                  transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = 'var(--shadow-xl)'
                    e.currentTarget.style.borderColor = `${color}40`
                    e.currentTarget.querySelector('.facility-icon').style.background = `${color}20`
                    e.currentTarget.querySelector('.facility-icon').style.transform = 'scale(1.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none'
                    e.currentTarget.style.boxShadow = 'var(--shadow-card)'
                    e.currentTarget.style.borderColor = 'var(--border-light)'
                    e.currentTarget.querySelector('.facility-icon').style.background = `${color}12`
                    e.currentTarget.querySelector('.facility-icon').style.transform = 'none'
                  }}
                >
                  {/* Gradient top accent */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: `linear-gradient(90deg, ${color}, ${color}80)`,
                    borderRadius: '20px 20px 0 0',
                  }} />

                  <div className="facility-icon" style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: `${color}12`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                    transition: 'all 0.3s',
                  }}>
                    <Icon size={28} color={color} />
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>{title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7, margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Facilities */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><ShieldCheck size={12} /> More Amenities</div>
            <h2 data-animate className="section-title delay-1">Additional <span className="gradient-text">Amenities</span></h2>
            <div data-animate className="divider delay-2" />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
            {additionalFacilities.map(({ icon: Icon, label }, i) => (
              <div key={label} data-animate style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'white',
                borderRadius: 12,
                padding: '16px 24px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-light)',
                transitionDelay: `${i * 0.1}s`,
                transition: 'all 0.3s',
                minWidth: 180,
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary-300)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.transform = 'none' }}
              >
                <div className="icon-box icon-box-sm icon-box-light">
                  <Icon size={18} />
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" style={{ padding: '70px 0', background: 'linear-gradient(135deg, #0d2b6b 0%, #1565c0 40%, #2e7d32 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 data-animate style={{ fontSize: '2rem', color: 'white', marginBottom: 14 }}>
            Come See Our Campus in Person
          </h2>
          <p data-animate className="delay-1" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 30, maxWidth: 480, margin: '0 auto 30px' }}>
            Schedule a campus visit and experience our world-class facilities firsthand.
          </p>
          <Link data-animate className="delay-2 btn btn-lg" to="/contact" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700 }}>
            Book a Campus Visit <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
