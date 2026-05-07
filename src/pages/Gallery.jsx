import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Images, Star, Music, Trophy, FlaskConical, GraduationCap, Flag, Flower2 } from 'lucide-react'
import facilitiesImg from '../assets/images/Facilities.png'

const categories = [
  { id: 'all', label: 'All', icon: Images },
  { id: 'annual', label: 'Annual Day', icon: Star },
  { id: 'sports', label: 'Sports Day', icon: Trophy },
  { id: 'science', label: 'Science Expo', icon: FlaskConical },
  { id: 'cultural', label: 'Cultural Events', icon: Music },
  { id: 'classroom', label: 'Classroom', icon: GraduationCap },
  { id: 'independence', label: 'Independence Day', icon: Flag },
  { id: 'pongal', label: 'Pongal', icon: Flower2 },
]

const galleryItems = [
  { id: 1, cat: 'annual', title: 'Annual Day 2024', sub: 'Grand Celebration', gradient: 'linear-gradient(135deg,#1a237e,#1565c0)', span: 2 },
  { id: 2, cat: 'sports', title: 'Sports Day', sub: 'District Champions', gradient: 'linear-gradient(135deg,#d97706,#f59e0b)' },
  { id: 3, cat: 'science', title: 'Science Exhibition', sub: 'Innovative Projects', gradient: 'linear-gradient(135deg,#059669,#10b981)' },
  { id: 4, cat: 'cultural', title: 'Cultural Fest', sub: 'Dance & Music', gradient: 'linear-gradient(135deg,#dc2626,#f87171)' },
  { id: 5, cat: 'annual', title: 'Prize Distribution', sub: 'Award Ceremony', gradient: 'linear-gradient(135deg,#2e7d32,#4caf50)' },
  { id: 6, cat: 'independence', title: 'Independence Day', sub: 'Patriotic Parade', gradient: 'linear-gradient(135deg,#1d4ed8,#60a5fa)', span: 2 },
  { id: 7, cat: 'classroom', title: 'Smart Classroom', sub: 'Interactive Learning', gradient: 'linear-gradient(135deg,#0891b2,#22d3ee)' },
  { id: 8, cat: 'pongal', title: 'Pongal Festival', sub: 'Cultural Heritage', gradient: 'linear-gradient(135deg,#b45309,#fbbf24)' },
  { id: 9, cat: 'sports', title: 'Athletics Meet', sub: '100m Sprint Finals', gradient: 'linear-gradient(135deg,#dc2626,#fb923c)' },
  { id: 10, cat: 'cultural', title: 'Music Concert', sub: 'School Choir', gradient: 'linear-gradient(135deg,#0891b2,#1d4ed8)' },
  { id: 11, cat: 'science', title: 'Robotics Club', sub: 'Innovation Lab', gradient: 'linear-gradient(135deg,#059669,#0891b2)' },
  { id: 12, cat: 'classroom', title: 'Library Sessions', sub: 'Reading Hour', gradient: 'linear-gradient(135deg,#0d47a1,#1565c0)' },
]

export default function Gallery() {
  const [active, setActive] = useState('all')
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
      if (orb2Ref.current) orb2Ref.current.style.transform = `translateY(${y * -0.21}px)`
      if (orb3Ref.current) orb3Ref.current.style.transform = `translateY(${y * 0.47}px)`
      if (heroTextRef.current) heroTextRef.current.style.transform = `translateY(${y * 0.13}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filtered = active === 'all' ? galleryItems : galleryItems.filter((g) => g.cat === active)

  return (
    <>
      <div className="page-hero" style={{ background: `linear-gradient(135deg, rgba(13,32,96,0.55) 0%, rgba(21,101,192,0.50) 45%, rgba(41,121,255,0.45) 100%), url(${facilitiesImg}) center/cover fixed` }}>
        <div ref={patternRef} className="parallax-layer" style={{
          position: 'absolute', inset: '-20%',
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)',
          backgroundSize: '36px 36px',
        }} />
        <div ref={orb1Ref} style={{ position: 'absolute', width: '72%', height: '90%', top: '-20%', right: '-12%', background: 'radial-gradient(ellipse at center, rgba(13,71,161,0.85) 0%, transparent 65%)', animation: 'float 10s ease-in-out infinite' }} />
        <div ref={orb2Ref} style={{ position: 'absolute', width: '55%', height: '70%', bottom: '-20%', left: '-10%', background: 'radial-gradient(ellipse at center, rgba(27,94,32,0.78) 0%, transparent 65%)', animation: 'float2 13s ease-in-out infinite' }} />
        <div ref={orb3Ref} style={{ position: 'absolute', width: '38%', height: '52%', bottom: '10%', right: '20%', background: 'radial-gradient(ellipse at center, rgba(230,81,0,0.72) 0%, transparent 65%)', animation: 'float3 11s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.14)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #1a237e 0%, #2e7d32 50%, #e65100 100%)', opacity: 0.9 }} />

        <div ref={heroTextRef} className="parallax-layer page-hero-content container">
          <div className="page-hero-tag"><Images size={12} /> Gallery</div>
          <h1>Campus Life at MMA School</h1>
          <p>Explore the vibrant moments of learning, celebrations, achievements, and memorable campus activities.</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Gallery</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filter Tabs */}
          <div data-animate style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 48 }}>
            {categories.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActive(id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '9px 18px',
                  borderRadius: 100,
                  border: active === id ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
                  background: active === id ? 'var(--primary)' : 'white',
                  color: active === id ? 'white' : 'var(--text-secondary)',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  fontFamily: 'Poppins,sans-serif',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: active === id ? '0 4px 14px rgba(26,35,126,0.3)' : 'none',
                }}
                onMouseEnter={(e) => {
                  if (active !== id) {
                    e.currentTarget.style.borderColor = 'var(--primary-300)'
                    e.currentTarget.style.color = 'var(--primary)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (active !== id) {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 20,
          }}>
            {filtered.map(({ id, title, sub, gradient }, i) => (
              <div
                key={id}
                data-animate
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-card)',
                  transitionDelay: `${i * 0.06}s`,
                  cursor: 'pointer',
                  position: 'relative',
                  aspectRatio: '4/3',
                  background: gradient,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.03)'
                  e.currentTarget.style.boxShadow = 'var(--shadow-xl)'
                  e.currentTarget.querySelector('.gallery-overlay').style.opacity = '1'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)'
                  e.currentTarget.querySelector('.gallery-overlay').style.opacity = '0'
                }}
              >
                {/* Subtle pattern overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)',
                  backgroundSize: '24px 24px',
                }} />

                {/* Photo placeholder icon */}
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Images size={48} color="rgba(255,255,255,0.25)" strokeWidth={1} />
                </div>

                {/* Bottom Label */}
                <div style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                  padding: '24px 18px 16px',
                }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'white', lineHeight: 1.2 }}>{title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', marginTop: 3 }}>{sub}</div>
                </div>

                {/* Hover Overlay */}
                <div className="gallery-overlay" style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(26,35,126,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s',
                }}>
                  <div style={{
                    width: 48, height: 48,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.9)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Images size={22} color="var(--primary)" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <Images size={48} color="var(--primary-300)" style={{ margin: '0 auto 16px', display: 'block' }} />
              <p style={{ color: 'var(--text-muted)' }}>No photos in this category yet.</p>
            </div>
          )}

          <div data-animate style={{ textAlign: 'center', marginTop: 56 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: 20 }}>
              More photos coming soon. Follow us on social media for the latest updates.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Contact Us <Star size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
