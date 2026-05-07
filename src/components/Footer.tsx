import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--card-border)', padding: '4rem 0 2rem 0', marginTop: '4rem' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        
        <div>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="text-gradient">Repro Services</span>
          </h3>
          <p style={{ opacity: 0.8, marginBottom: '1rem' }}>
            High-Quality Printing Solutions in Patna. Branding, Printing, and Advertising tailored for your success.
          </p>
        </div>

        <div>
          <h4 style={{ marginBottom: '1rem' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link href="/" style={{ opacity: 0.8 }}>Home</Link></li>
            <li><Link href="/about" style={{ opacity: 0.8 }}>About Us</Link></li>
            <li><Link href="/book" style={{ opacity: 0.8 }}>Book Order</Link></li>
            <li><Link href="/track" style={{ opacity: 0.8 }}>Track Order</Link></li>
            <li><Link href="/admin" style={{ opacity: 0.8 }}>Admin Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ marginBottom: '1rem' }}>Contact Info</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', opacity: 0.8 }}>
              <MapPin size={20} color="var(--primary)" style={{ flexShrink: 0 }} />
              <span>Patna, Bihar, India</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.8 }}>
              <Phone size={20} color="var(--primary)" />
              <span>+91 93087 62244</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', opacity: 0.8 }}>
              <Mail size={20} color="var(--primary)" />
              <span>contact@reproservices.in</span>
            </li>
          </ul>
        </div>

      </div>
      
      <div className="container" style={{ textAlign: 'center', opacity: 0.6, paddingTop: '2rem', borderTop: '1px solid var(--card-border)', fontSize: '0.9rem' }}>
        <p>&copy; {new Date().getFullYear()} Repro Services. All rights reserved.</p>
      </div>
    </footer>
  );
}
