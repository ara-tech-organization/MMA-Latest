import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Share2, Camera, PlayCircle, ArrowRight, Heart } from 'lucide-react'
import logo from '../assets/Logo.png'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Footer() {
  return (
    <>
    <footer style={{
      background: 'linear-gradient(160deg, #060d30 0%, #0a1640 50%, #030814 100%)',
      color: 'rgba(255,255,255,0.8)',
      paddingTop: 70,
    }}>
      <div className="container">
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 1.4fr 1.5fr',
          gap: 'clamp(32px, 5vw, 64px)',
          paddingBottom: 56,
        }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 18 }}>
              {/* White pill background so the logo reads clearly on the dark footer */}
              <div style={{
                display: 'inline-block',
                background: 'white',
                borderRadius: 14,
                padding: '8px 16px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
              }}>
                <img src={logo} alt="MMA School Logo" style={{ width: 200, height: 'auto', objectFit: 'contain', display: 'block' }} />
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, marginBottom: 22 }}>
              MMA Higher Secondary School is committed to delivering quality education, discipline, and holistic student development for a brighter future.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { icon: Share2, href: '#', label: 'Facebook' },
                { icon: Camera, href: '#', label: 'Instagram' },
                { icon: PlayCircle, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 8,
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.7)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(21,101,192,0.25)'
                    e.currentTarget.style.borderColor = 'rgba(21,101,192,0.5)'
                    e.currentTarget.style.color = '#90caf9'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
                    e.currentTarget.style.transform = 'none'
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Quick Links
            </h4>
            <ul className="footer-links-2col" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: '0.875rem',
                      color: 'rgba(255,255,255,0.65)',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#90caf9'
                      e.currentTarget.style.paddingLeft = '4px'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255,255,255,0.65)'
                      e.currentTarget.style.paddingLeft = '0'
                    }}
                  >
                    <ArrowRight size={13} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 7, background: 'rgba(21,101,192,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={15} color="#90caf9" />
                </div>
                <p style={{ fontSize: '0.825rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: 0 }}>
                  Pappanadu, Orathanadu Taluk,<br />
                  Thanjavur District,<br />
                  Tamil Nadu – 614626
                </p>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 7, background: 'rgba(21,101,192,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={15} color="#90caf9" />
                </div>
                <div>
                  <p style={{ fontSize: '0.825rem', color: 'rgba(255,255,255,0.65)', margin: 0, lineHeight: 1.8 }}>
                    04372 – 290566<br />
                    04372 – 290577 (HS)<br />
                    96009 61334
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', paddingTop: 4, paddingBottom: 4 }}>
                <div style={{ width: 32, height: 32, borderRadius: 7, background: 'rgba(21,101,192,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={15} color="#90caf9" />
                </div>
                <a
                  href="mailto:mmaschoolpappanadu@gmail.com"
                  style={{ fontSize: 'clamp(0.65rem, 1.8vw, 0.825rem)', color: 'rgba(255,255,255,0.65)', transition: 'color 0.2s', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#90caf9'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                >
                  mmaschoolpappanadu@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Admissions CTA */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '1px' }}>
              Admissions 2026–27
            </h4>
            <div style={{
              background: 'rgba(21,101,192,0.15)',
              border: '1px solid rgba(21,101,192,0.3)',
              borderRadius: 14,
              padding: '20px',
            }}>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', marginBottom: 16, lineHeight: 1.6 }}>
                Admissions are now open for the academic year 2026–2027. Join us on a journey of excellence.
              </p>
              <Link
                to="/admissions"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  background: 'linear-gradient(135deg,#1a237e,#1565c0)',
                  color: 'white',
                  padding: '10px 20px',
                  borderRadius: 8,
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  fontFamily: 'Poppins,sans-serif',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 14px rgba(26,35,126,0.35)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(26,35,126,0.45)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(26,35,126,0.35)'
                }}
              >
                Apply Now <ArrowRight size={14} />
              </Link>
            </div>

            {/* Quote */}
            <div style={{ marginTop: 24, padding: '16px 20px', borderLeft: '3px solid rgba(21,101,192,0.5)', background: 'rgba(255,255,255,0.04)', borderRadius: '0 8px 8px 0' }}>
              <p style={{ fontSize: '0.825rem', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', margin: 0, lineHeight: 1.65 }}>
                "Educating Minds, Inspiring Futures."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: '20px 0',
      }}>
        <div className="container footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', margin: 0 }}>
            © {new Date().getFullYear()} MMA Higher Secondary School. All rights reserved.
          </p>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', margin: 0, display: 'flex', alignItems: 'center', gap: 5 }}>
            Made with <Heart size={12} color="#90caf9" fill="#90caf9" /> in Pappanadu, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
    </>
  )
}
