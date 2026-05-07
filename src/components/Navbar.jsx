import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/Logo.png'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.98)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(26,35,126,0.08)' : 'none',
      }}>
        <div className="container nav-inner">
          {/* Logo — 250px on desktop, 72px on tablet/mobile */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            <img
              src={logo}
              alt="MMA School Logo"
              className="logo-img"
              style={{ objectFit: 'contain', display: 'block' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="desktop-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                style={({ isActive }) => ({
                  padding: '7px 13px',
                  borderRadius: 8,
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  fontFamily: 'Poppins, sans-serif',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--primary-100)' : 'transparent',
                  transition: 'all 0.2s',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                })}
                onMouseEnter={(e) => {
                  if (!e.target.style.background.includes('primary-100')) {
                    e.target.style.background = 'var(--primary-50)'
                    e.target.style.color = 'var(--primary)'
                  }
                }}
                onMouseLeave={(e) => {
                  const isActive = e.target.classList.contains('active')
                  if (!isActive) {
                    e.target.style.background = 'transparent'
                    e.target.style.color = 'var(--text-secondary)'
                  }
                }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
            <Link to="/admissions" className="btn btn-primary nav-apply-btn" style={{ padding: '9px 20px', fontSize: '0.8rem' }} aria-label="Apply Now">
              Apply Now
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                background: 'transparent',
                border: '1.5px solid var(--border)',
                borderRadius: 8,
                padding: 8,
                cursor: 'pointer',
                color: 'var(--text-primary)',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s',
              }}
              className="hamburger-btn"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        background: 'rgba(15,10,30,0.5)',
        backdropFilter: 'blur(4px)',
        opacity: isOpen ? 1 : 0,
        pointerEvents: isOpen ? 'auto' : 'none',
        transition: 'opacity 0.3s',
      }} onClick={() => setIsOpen(false)} />

      {/* Mobile Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: 300,
        background: 'white',
        zIndex: 1001,
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        boxShadow: '-20px 0 60px rgba(26,35,126,0.15)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 20px',
        gap: 8,
        overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--primary)' }}>Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            style={{ background: 'var(--primary-100)', border: 'none', borderRadius: 8, padding: 8, cursor: 'pointer', color: 'var(--primary)', display: 'flex' }}
          >
            <X size={18} />
          </button>
        </div>
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setIsOpen(false)}
            style={({ isActive }) => ({
              padding: '12px 16px',
              borderRadius: 10,
              fontSize: '0.9rem',
              fontWeight: 600,
              fontFamily: 'Poppins, sans-serif',
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              background: isActive ? 'var(--primary-100)' : 'transparent',
              textDecoration: 'none',
              display: 'block',
              transition: 'all 0.2s',
            })}
          >
            {link.label}
          </NavLink>
        ))}
        <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: '1px solid var(--border)' }}>
          <Link
            to="/admissions"
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => setIsOpen(false)}
          >
            Apply Now
          </Link>
        </div>
      </div>

      {/* Spacer — height matches navbar via CSS class */}
      <div className="nav-spacer" />

      <style>{`
        /* ── Large Desktop (≥1280px) ── */
        @media (min-width: 1280px) {
          .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 90px; }
          .logo-img { width: 250px; height: 78px; }
          .nav-spacer { height: 90px; }
          .hamburger-btn { display: none !important; }
          .desktop-nav { gap: 4px !important; }
          .desktop-nav a { padding: 8px 16px; font-size: 0.875rem; }
        }

        /* ── Small Laptop (1025px–1279px) ── */
        @media (min-width: 1025px) and (max-width: 1279px) {
          .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 80px; }
          .logo-img { width: 180px; height: 56px; }
          .nav-spacer { height: 80px; }
          .hamburger-btn { display: none !important; }
          .desktop-nav { gap: 2px !important; }
          .desktop-nav a { padding: 7px 12px !important; font-size: 0.825rem !important; }
        }

        /* ── Tablet (769px–1024px): full nav, compact ── */
        @media (min-width: 769px) and (max-width: 1024px) {
          .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 68px; }
          .logo-img { width: 120px; height: 46px; }
          .nav-spacer { height: 68px; }
          .hamburger-btn { display: none !important; }
          .desktop-nav { gap: 0 !important; display: flex !important; }
          .desktop-nav a { padding: 5px 6px !important; font-size: 0.72rem !important; }
          .nav-apply-btn { padding: 7px 12px !important; font-size: 0.72rem !important; }
        }

        /* ── Mobile (≤768px): hamburger only ── */
        @media (max-width: 768px) {
          .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 64px; }
          .logo-img { width: 72px; height: 52px; }
          .nav-spacer { height: 64px; }
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }

        /* ── Small phones (≤480px) ── */
        @media (max-width: 480px) {
          .nav-inner { height: 60px; }
          .logo-img { width: 62px; height: 46px; }
          .nav-spacer { height: 60px; }
        }

        /* ── Smallest phones (≤375px) ── */
        @media (max-width: 375px) {
          .nav-inner { height: 56px; }
          .logo-img { width: 54px; height: 40px; }
          .nav-spacer { height: 56px; }
        }
      `}</style>
    </>
  )
}
