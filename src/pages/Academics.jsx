import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen, GraduationCap, Monitor, FlaskConical, Calculator,
  Microscope, TrendingUp, CheckCircle, ArrowRight, Layers,
  BrainCircuit, ChartBar, Clock, Sprout, Library, PenLine, School
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import academicsImg from '../assets/images/Academics.png'

const levels = [
  { icon: Sprout, label: 'Kindergarten', sub: 'LKG & UKG', desc: 'Foundation learning through play, activity, and exploration.' },
  { icon: Library, label: 'Primary School', sub: 'Classes I – V', desc: 'Core subjects with activity-based and concept-oriented approach.' },
  { icon: PenLine, label: 'Middle School', sub: 'Classes VI – VIII', desc: 'In-depth subject learning with critical thinking activities.' },
  { icon: School, label: 'High School', sub: 'Classes IX – X', desc: 'Board preparation with focused guidance and regular assessments.' },
  { icon: GraduationCap, label: 'Higher Secondary', sub: 'Classes XI – XII', desc: 'Specialised streams guiding students toward higher education.' },
]

const streams = [
  {
    icon: Calculator,
    title: 'Mathematics with Computer Science',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
    color: '#1a237e',
  },
  {
    icon: Microscope,
    title: 'Biology Science Group',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Botany / Zoology'],
    color: '#0891b2',
  },
  {
    icon: TrendingUp,
    title: 'Commerce with Computer Applications',
    subjects: ['Accountancy', 'Commerce', 'Economics', 'Computer Applications'],
    color: '#d97706',
  },
  {
    icon: ChartBar,
    title: 'Commerce & Accountancy',
    subjects: ['Accountancy', 'Commerce', 'Economics', 'Business Maths'],
    color: '#dc2626',
  },
]

const methodology = [
  { icon: BrainCircuit, title: 'Activity-Based Learning', desc: 'Hands-on activities that make concepts tangible and memorable.' },
  { icon: Monitor, title: 'Smart Classroom Teaching', desc: 'Digital boards and multimedia tools for interactive lessons.' },
  { icon: FlaskConical, title: 'Practical & Concept Learning', desc: 'Lab-based learning that bridges theory and real-world application.' },
  { icon: Layers, title: 'Digital Learning Support', desc: 'Online resources and digital content to supplement classroom teaching.' },
  { icon: Clock, title: 'Regular Assessments', desc: 'Continuous evaluations and performance tracking for steady progress.' },
  { icon: GraduationCap, title: 'Board Exam Preparation', desc: 'Focused coaching and mock examinations for board readiness.' },
]

export default function Academics() {
  const patternRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const heroTextRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.44}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.30}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.20}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.48}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.13}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="page-hero" style={{ background: `linear-gradient(135deg, rgba(13,32,96,0.55) 0%, rgba(21,101,192,0.50) 45%, rgba(41,121,255,0.45) 100%), url(${academicsImg}) center/cover fixed` }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '70%', height: '90%', top: '-18%', right: '-12%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.85) 0%, transparent 65%)', animation: 'float 9s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '55%', height: '70%', bottom: '-18%', left: '-10%', background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.78) 0%, transparent 65%)', animation: 'float2 13s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '38%', height: '52%', bottom: '12%', right: '22%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.72) 0%, transparent 65%)', animation: 'float3 10s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><BookOpen size={12} /> Academics</div>
          <h1>Academic Excellence</h1>
          <p>Our curriculum builds strong foundations while encouraging innovation, creativity, and practical learning.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Academics</span>
          </div>
        </div>
      </div>

      {/* Intro */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
            <div data-animate className="section-tag"><BookOpen size={12} /> Curriculum</div>
            <h2 data-animate className="section-title delay-1">
              Designed for <span className="gradient-text-green">Lifelong Success</span>
            </h2>
            <p data-animate className="section-subtitle delay-2">
              From kindergarten to higher secondary, our curriculum is designed to provide students with a strong academic foundation while encouraging innovation and practical learning at every stage.
            </p>
            <div data-animate className="divider delay-3" />
          </div>

          <div data-animate style={{ marginTop: 48, position: 'relative' }}>
            <ImagePlaceholder
              src={academicsImg}
              alt="MMA School smart classroom"
              height={300}
              style={{ borderRadius: 24, boxShadow: 'var(--shadow-lg)' }}
            />
            <div style={{ position: 'absolute', bottom: 16, left: 20, right: 20, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[{ v: 'KG – XII', l: 'All Levels' }, { v: '4 Streams', l: 'Higher Sec.' }, { v: 'Smart', l: 'Classrooms' }, { v: '60+', l: 'Faculty' }].map(({ v, l }) => (
                <div key={l} style={{ background: 'rgba(255,255,255,0.9)', borderRadius: 10, padding: '8px 14px', textAlign: 'center', backdropFilter: 'blur(8px)' }}>
                  <div style={{ fontWeight: 900, fontSize: '0.9rem', color: 'var(--primary)' }}>{v}</div>
                  <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', marginTop: 1 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Levels */}
      <section className="section section-alt" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><Layers size={12} /> Academic Levels</div>
            <h2 data-animate className="section-title delay-1" style={{ fontWeight: 600 }}>From <span className="gradient-text">Kindergarten to HSC</span></h2>
            <div data-animate className="divider delay-2" />
          </div>

          <div style={{ position: 'relative' }} className="timeline-wrap">
            {/* Timeline center line — hidden on mobile via CSS */}
            <div className="timeline-line" style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: 3,
              background: 'linear-gradient(180deg, var(--primary-200), var(--primary-400))',
              transform: 'translateX(-50%)',
              borderRadius: 2,
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }} className="timeline-list">
              {levels.map(({ icon: LevelIcon, label, sub, desc }, i) => (
                <div key={label} data-animate className={`timeline-item timeline-item-${i % 2 === 0 ? 'left' : 'right'}`} style={{ transitionDelay: `${i * 0.1}s` }}>
                  {/* Icon dot */}
                  <div className="timeline-dot">
                    <LevelIcon size={18} color="white" />
                  </div>
                  <div className="timeline-card"
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary-300)'; e.currentTarget.style.transform = 'scale(1.02)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.transform = 'none' }}
                  >
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--primary)', marginBottom: 4 }}>{label}</div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 10 }}>{sub}</div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.65 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <style>{`
            .timeline-item {
              display: flex;
              justify-content: flex-start;
              position: relative;
            }
            .timeline-item-right { justify-content: flex-end; }
            .timeline-dot {
              position: absolute;
              left: 50%;
              top: 50%;
              transform: translate(-50%, -50%);
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background: var(--primary-gradient);
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 14px rgba(26,35,126,0.35);
              z-index: 1;
              flex-shrink: 0;
            }
            .timeline-card {
              width: 44%;
              background: white;
              border-radius: 16px;
              padding: 22px 24px;
              box-shadow: var(--shadow-card);
              border: 1px solid var(--border-light);
              transition: all 0.3s;
            }
            @media (max-width: 767px) {
              .timeline-line { display: none !important; }
              .timeline-item, .timeline-item-right { justify-content: flex-start !important; }
              .timeline-card { width: 100% !important; padding: 18px 16px !important; }
              .timeline-dot {
                position: static !important;
                transform: none !important;
                width: 36px !important;
                height: 36px !important;
                margin-bottom: 12px;
                flex-shrink: 0;
              }
              .timeline-item, .timeline-item-right {
                flex-direction: column !important;
                align-items: flex-start !important;
              }
              .timeline-list { gap: 20px !important; }
            }
          `}</style>
        </div>
      </section>

      {/* Streams */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><GraduationCap size={12} /> Higher Secondary</div>
            <h2 data-animate className="section-title delay-1">Streams <span className="gradient-text-green">Offered</span></h2>
            <p data-animate className="section-subtitle delay-2">
              Choose the stream that aligns with your interests and future career goals.
            </p>
            <div data-animate className="divider delay-3" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {streams.map(({ icon: Icon, title, subjects, color }, i) => (
              <div key={title} className="card" data-animate style={{ transitionDelay: `${i * 0.1}s` }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Icon size={26} color={color} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16, lineHeight: 1.35 }}>{title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {subjects.map((s) => (
                    <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <CheckCircle size={14} color={color} style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Methodology */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><BrainCircuit size={12} /> Methodology</div>
            <h2 data-animate className="section-title delay-1">How We <span className="gradient-text">Teach</span></h2>
            <p data-animate className="section-subtitle delay-2">
              Our teaching methodology blends traditional excellence with modern innovation.
            </p>
            <div data-animate className="divider delay-3" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {methodology.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} data-animate style={{
                display: 'flex',
                gap: 18,
                alignItems: 'flex-start',
                background: 'white',
                borderRadius: 16,
                padding: '22px',
                boxShadow: 'var(--shadow-card)',
                border: '1px solid var(--border-light)',
                transition: 'all 0.3s',
                transitionDelay: `${i * 0.08}s`,
              }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary-200)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.transform = 'none' }}
              >
                <div className="icon-box icon-box-sm" style={{ flexShrink: 0, marginTop: 2 }}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 7 }}>{title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" style={{ padding: '70px 0', background: 'linear-gradient(135deg, #0d2b6b 0%, #1565c0 40%, #2e7d32 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 data-animate style={{ fontSize: '2rem', color: 'white', marginBottom: 14 }}>
            Ready to Start Your Academic Journey?
          </h2>
          <p data-animate className="delay-1" style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 30, maxWidth: 480, margin: '0 auto 30px' }}>
            Enrol in one of our programmes and take the first step towards a bright future.
          </p>
          <Link data-animate className="delay-2 btn btn-lg" to="/admissions" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700 }}>
            Apply Now <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line { display: none; }
          [data-animate] > div:last-child { width: 100% !important; }
        }
      `}</style>
    </>
  )
}
