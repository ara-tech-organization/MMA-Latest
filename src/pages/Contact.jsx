import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin, Phone, Mail, MessageSquare, Send,
  Clock, Share2, Camera, PlayCircle, CheckCircle
} from 'lucide-react'
import ImagePlaceholder from '../components/ImagePlaceholder'
import contactImg from '../assets/images/About.png'

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['Pappanadu, Orathanadu Taluk,', 'Thanjavur District,', 'Tamil Nadu – 614626'],
    color: '#1a237e',
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    lines: ['04372 – 290566', '04372 – 290577 (Higher Sec.)', 'Mobile: 96009 61334'],
    color: '#d97706',
  },
  {
    icon: Mail,
    title: 'Email Address',
    lines: ['mmaschoolpappanadu@gmail.com'],
    color: '#2563eb',
    link: 'mailto:mmaschoolpappanadu@gmail.com',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Monday – Saturday', '8:00 AM – 4:00 PM', 'Sundays & Holidays: Closed'],
    color: '#d97706',
  },
]

export default function Contact() {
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
      if (patternRef.current) patternRef.current.style.transform = `translateY(${y * 0.42}px)`
      if (orb1Ref.current) orb1Ref.current.style.transform = `translateY(${y * 0.32}px)`
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.20}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.46}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.12}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setForm({ studentName: '', parentName: '', phone: '', classApplying: '', message: '' })
  }

  return (
    <>
      <div className="page-hero" style={{ background: 'linear-gradient(135deg, #060d30 0%, #0a1f60 45%, #1565c0 100%)' }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '68%', height: '86%', top: '-20%', right: '-10%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.85) 0%, transparent 65%)', animation: 'float 9s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '54%', height: '66%', bottom: '-20%', left: '-10%', background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.78) 0%, transparent 65%)', animation: 'float2 11s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '35%', height: '48%', top: '22%', right: '25%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.72) 0%, transparent 65%)', animation: 'float3 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><MessageSquare size={12} /> Contact Us</div>
          <h1>Get in Touch</h1>
          <p>We're here to answer your questions and welcome you into the MMA family.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact</span>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div data-animate className="section-tag"><MessageSquare size={12} /> Reach Us</div>
            <h2 data-animate className="section-title delay-1">Contact <span className="gradient-text-green">Information</span></h2>
            <div data-animate className="divider delay-2" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 24, marginBottom: 64 }}>
            {contactInfo.map(({ icon: Icon, title, lines, color, link }, i) => (
              <div key={title} className="card" data-animate style={{ transitionDelay: `${i * 0.1}s`, textAlign: 'center' }}>
                <div style={{ width: 64, height: 64, borderRadius: 16, background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                  <Icon size={26} color={color} />
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12 }}>{title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {lines.map((line, j) => (
                    link && j === 0 ? (
                      <a key={j} href={link} style={{ fontSize: '0.85rem', color: color, fontWeight: 600, wordBreak: 'break-all', transition: 'opacity 0.2s' }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                      >{line}</a>
                    ) : (
                      <span key={j} style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{line}</span>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Map + Form */}
          <div className="grid-2col" style={{ display: 'grid', gap: 'clamp(20px, 4vw, 40px)', alignItems: 'start' }}>
            {/* Map + Campus image */}
            <div data-animate="fade-left">
              {/* Campus photo */}
              <div style={{ marginBottom: 24, position: 'relative' }}>
                <ImagePlaceholder
                  src={contactImg}
                  alt="MMA School campus"
                  aspectRatio="16/7"
                  style={{ boxShadow: 'var(--shadow-lg)', borderRadius: 16 }}
                />
                <div style={{ position: 'absolute', bottom: 12, left: 14, background: 'rgba(255,255,255,0.93)', borderRadius: 10, padding: '8px 14px', backdropFilter: 'blur(8px)' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.8rem', color: 'var(--primary)' }}>MMA Higher Secondary School</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 1 }}>Pappanadu, Thanjavur District</div>
                </div>
              </div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: 20 }}>
                Find <span className="gradient-text">Us Here</span>
              </h3>
              <div style={{
                borderRadius: 20,
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border)',
                marginBottom: 24,
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, var(--primary-50) 0%, var(--primary-100) 100%)',
                  height: 300,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  position: 'relative',
                }}>
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `
                      linear-gradient(rgba(26,35,126,0.08) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(26,35,126,0.08) 1px, transparent 1px)
                    `,
                    backgroundSize: '32px 32px',
                  }} />
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(26,35,126,0.35)', position: 'relative', animation: 'float 3s ease-in-out infinite' }}>
                    <MapPin size={28} color="white" />
                  </div>
                  <div style={{ textAlign: 'center', position: 'relative' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>MMA Higher Secondary School</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>Pappanadu, Thanjavur Dist., TN – 614626</div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Pappanadu+Orathanadu+Thanjavur+Tamil+Nadu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ position: 'relative', fontSize: '0.8rem', padding: '10px 18px' }}
                  >
                    Open in Google Maps <MapPin size={14} />
                  </a>
                </div>
              </div>

              {/* Social */}
              <div style={{ background: 'var(--bg-secondary)', borderRadius: 16, padding: '22px 24px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <h4 style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 16 }}>Follow Us</h4>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {[
                    { icon: Share2, label: 'Facebook', color: '#1877f2' },
                    { icon: Camera, label: 'Instagram', color: '#e4405f' },
                    { icon: PlayCircle, label: 'YouTube', color: '#ff0000' },
                  ].map(({ icon: Icon, label, color }) => (
                    <a
                      key={label}
                      href="#"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '9px 14px',
                        borderRadius: 10,
                        background: 'white',
                        border: '1px solid var(--border)',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = color
                        e.currentTarget.style.color = color
                        e.currentTarget.style.transform = 'translateY(-2px)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border)'
                        e.currentTarget.style.color = 'var(--text-secondary)'
                        e.currentTarget.style.transform = 'none'
                      }}
                    >
                      <Icon size={16} color={color} />
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div data-animate="fade-right">
              <div style={{
                background: 'white',
                borderRadius: 24,
                padding: 'clamp(18px, 4vw, 40px)',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-light)',
                boxSizing: 'border-box',
                maxWidth: '100%',
                overflow: 'hidden',
              }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 6 }}>Send us a Message</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 28 }}>
                  Have a question? Fill in the form below and we'll respond promptly.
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
                    <span style={{ fontSize: '0.875rem', color: '#16a34a', fontWeight: 600 }}>
                      Message sent successfully! We'll get back to you soon.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Student Name *</label>
                      <input className="form-input" type="text" placeholder="Student's name" value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Parent Name *</label>
                      <input className="form-input" type="text" placeholder="Parent's name" value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} required />
                    </div>
                  </div>
                  <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input className="form-input" type="tel" placeholder="Contact number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Class Applying For</label>
                      <select className="form-input" value={form.classApplying} onChange={(e) => setForm({ ...form, classApplying: e.target.value })} style={{ cursor: 'pointer' }}>
                        <option value="">Select class</option>
                        <option>LKG / UKG</option>
                        <option>Class I – V</option>
                        <option>Class VI – VIII</option>
                        <option>Class IX – X</option>
                        <option>Class XI – XII</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message *</label>
                    <textarea className="form-input" placeholder="Write your message or question here..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required style={{ minHeight: 130 }} />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message <Send size={17} />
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
