import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ClipboardList, FileCheck, Calendar, FileText, CheckCircle,
  ArrowRight, Users, Phone, Mail, MapPin, Send, GraduationCap, Trophy, Star
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import admissionsImg from '../assets/images/Home1.png'

const steps = [
  { icon: FileText, step: '01', title: 'Submit Admission Enquiry', desc: 'Fill out the online enquiry form or visit our admission office with basic details.' },
  { icon: Calendar, step: '02', title: 'Campus Visit & Counseling', desc: 'Schedule a campus visit to explore our facilities and speak with the admission counsellor.' },
  { icon: ClipboardList, step: '03', title: 'Application Submission', desc: 'Submit the completed application form along with all required documents.' },
  { icon: CheckCircle, step: '04', title: 'Admission Confirmation', desc: 'Receive your admission confirmation letter and complete the enrollment process.' },
]

const documents = [
  'Birth Certificate',
  'Transfer Certificate (TC)',
  'Passport Size Photos (4 copies)',
  'Previous Academic Records',
  'Community Certificate (if applicable)',
  'Aadhaar Card / ID Proof',
]

export default function Admissions() {
  const [form, setForm] = useState({ studentName: '', parentName: '', phone: '', classApplying: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const patternRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const heroTextRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.43}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.31}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.22}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.49}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.13}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ studentName: '', parentName: '', phone: '', classApplying: '', message: '' })
  }

  return (
    <>
      <div className="page-hero" style={{ background: `linear-gradient(135deg, rgba(13,32,96,0.55) 0%, rgba(21,101,192,0.50) 45%, rgba(41,121,255,0.45) 100%), url(${admissionsImg}) center/cover fixed` }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '74%', height: '90%', top: '-22%', right: '-12%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.92) 0%, transparent 65%)', animation: 'float 9s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '56%', height: '70%', bottom: '-20%', left: '-10%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.62) 0%, transparent 65%)', animation: 'float2 12s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '40%', height: '55%', bottom: '8%', right: '20%', background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.58) 0%, transparent 65%)', animation: 'float3 10s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><ClipboardList size={12} /> Admissions</div>
          <h1>Admissions Open 2026–2027</h1>
          <p>Join the journey toward academic excellence and all-round development at MMA Higher Secondary School.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Admissions</span>
          </div>
        </div>
      </div>

      {/* School / Student intro banner */}
      <section className="section section-alt" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
            <div className="col-text">
              <div data-animate="fade-left" className="section-tag" style={{ display: 'inline-flex' }}>
                <GraduationCap size={12} /> Admissions 2026–27
              </div>
              <h2 data-animate="fade-left" className="delay-1" style={{ fontSize: '2rem', fontWeight: 800, margin: '14px 0 18px', lineHeight: 1.2 }}>
                Begin Your Child's<br /><span className="gradient-text-green">Bright Future Here</span>
              </h2>
              <p data-animate="fade-left" className="delay-2" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 28 }}>
                MMA Higher Secondary School welcomes students from LKG through Class XII. Our admissions process is simple, transparent, and designed to make every family feel at home.
              </p>
              <div data-animate="fade-left" className="delay-3" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {[
                  { icon: Trophy, text: '98% Board pass rate — top results every year' },
                  { icon: Users, text: '1200+ students in a safe, caring campus' },
                  { icon: Star, text: 'Smart classrooms and modern infrastructure' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left' }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--primary-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={16} color="var(--primary)" />
                    </div>
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)', textAlign: 'left' }}>{text}</span>
                  </div>
                ))}
              </div>
              <Link data-animate="fade-left" className="delay-4 btn btn-primary" to="/contact">
                Contact Admission Office <ArrowRight size={16} />
              </Link>
            </div>
            <div data-animate="fade-right" style={{ position: 'relative' }}>
              <ImagePlaceholder
                src={admissionsImg}
                alt="MMA School students"
                aspectRatio="4/3"
                style={{ boxShadow: 'var(--shadow-lg)', borderRadius: 20 }}
              />
              <div style={{ position: 'absolute', bottom: 18, left: 18, right: 18, display: 'flex', gap: 10 }}>
                {[{ v: '2026–27', l: 'Now Open' }, { v: 'KG–XII', l: 'All Classes' }, { v: '25+', l: 'Years' }].map(({ v, l }) => (
                  <div key={l} style={{ flex: 1, background: 'rgba(255,255,255,0.94)', borderRadius: 10, padding: '9px 6px', textAlign: 'center', backdropFilter: 'blur(8px)' }}>
                    <div style={{ fontWeight: 900, fontSize: '0.9rem', color: 'var(--primary)', lineHeight: 1 }}>{v}</div>
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)', marginTop: 2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><FileCheck size={12} /> How to Apply</div>
            <h2 data-animate className="section-title delay-1">Admission <span className="gradient-text">Process</span></h2>
            <p data-animate className="section-subtitle delay-2">
              A simple, transparent four-step process to join the MMA family.
            </p>
            <div data-animate className="divider delay-3" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, position: 'relative' }}>
            {steps.map(({ icon: Icon, step, title, desc }, i) => (
              <div key={step} data-animate style={{ transitionDelay: `${i * 0.12}s`, position: 'relative' }}>
                {/* Connector */}
                {i < steps.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    top: 36,
                    right: -12,
                    width: 24,
                    height: 2,
                    background: 'var(--primary-200)',
                    zIndex: 1,
                    display: 'none',
                  }} className="step-connector" />
                )}
                <div style={{
                  background: 'white',
                  borderRadius: 20,
                  padding: '32px 24px',
                  boxShadow: 'var(--shadow-card)',
                  border: '1px solid var(--border-light)',
                  textAlign: 'center',
                  height: '100%',
                  transition: 'all 0.3s',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'var(--primary-200)'; e.currentTarget.style.boxShadow = 'var(--shadow-xl)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.boxShadow = 'var(--shadow-card)' }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 16,
                    right: 18,
                    fontSize: '2.6rem',
                    fontWeight: 600,
                    color: '#f59e0b',
                    lineHeight: 1,
                    fontFamily: 'Poppins, sans-serif',
                  }}>{step}</div>
                  <div style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: 'var(--primary-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 18px',
                    boxShadow: '0 8px 20px rgba(26,35,126,0.25)',
                  }}>
                    <Icon size={26} color="white" />
                  </div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 10 }}>{title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.65, margin: 0 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents + Form */}
      <section className="section section-alt">
        <div className="container">
          <div className="grid-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 48, alignItems: 'start' }}>
            {/* Documents */}
            <div className="col-text">
              <div data-animate="fade-left" className="section-tag" style={{ display: 'inline-flex' }}>
                <FileText size={12} /> Documents Required
              </div>
              <h2 data-animate="fade-left" className="delay-1" style={{ fontSize: '1.8rem', fontWeight: 800, margin: '14px 0 24px' }}>
                Required <span className="gradient-text-green">Documents</span>
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {documents.map((doc, i) => (
                  <div key={doc} data-animate="fade-left" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    background: 'white',
                    borderRadius: 12,
                    padding: '14px 18px',
                    boxShadow: 'var(--shadow-sm)',
                    border: '1px solid var(--border-light)',
                    transition: 'all 0.2s',
                    transitionDelay: `${i * 0.07}s`,
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--primary-300)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; e.currentTarget.style.transform = 'none' }}
                  >
                    <div style={{ width: 34, height: 34, borderRadius: 8, background: 'var(--primary-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <CheckCircle size={17} color="var(--primary)" />
                    </div>
                    <span style={{ fontWeight: 500, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{doc}</span>
                  </div>
                ))}
              </div>

              <div data-animate="fade-left" style={{ marginTop: 28, padding: '20px', background: 'var(--primary-50)', borderRadius: 14, border: '1px solid var(--primary-200)' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <Phone size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: 6 }}>Contact Admission Office</div>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.65 }}>
                      04372 – 290566 / 04372 – 290577<br />
                      Mobile: 96009 61334<br />
                      mmaschoolpappanadu@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div data-animate="fade-right">
              <div style={{
                background: 'white',
                borderRadius: 24,
                padding: '40px',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-light)',
              }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 6 }}>Submit an Enquiry</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                  Fill in your details and we'll get back to you within 24 hours.
                </p>

                {submitted && (
                  <div style={{
                    background: '#f0fdf4',
                    border: '1px solid #bbf7d0',
                    borderRadius: 10,
                    padding: '14px 18px',
                    marginBottom: 20,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}>
                    <CheckCircle size={18} color="#16a34a" />
                    <span style={{ fontSize: '0.875rem', color: '#16a34a', fontWeight: 600 }}>Enquiry submitted! We'll contact you soon.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Student Name *</label>
                      <input className="form-input" type="text" placeholder="Enter student name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Parent Name *</label>
                      <input className="form-input" type="text" placeholder="Enter parent name" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input className="form-input" type="tel" placeholder="Enter phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Class Applying For *</label>
                      <select className="form-input" value={form.classApplying} onChange={(e) => setForm({ ...form, classApplying: e.target.value })} required style={{ cursor: 'pointer' }}>
                        <option value="">Select class</option>
                        <option>LKG / UKG</option>
                        <option>Class I – V</option>
                        <option>Class VI – VIII</option>
                        <option>Class IX – X</option>
                        <option>Class XI – XII</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message (Optional)</label>
                    <textarea className="form-input" placeholder="Any specific questions or requirements..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                    Submit Enquiry <Send size={17} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
