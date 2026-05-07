import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { MapPin, Phone, Mail } from 'lucide-react';

export const metadata = {
  title: 'Contact Us | Repro Services',
  description: 'Get in touch with Repro Services in Patna for all your printing needs.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '5rem 1.5rem', minHeight: '60vh' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 className="text-gradient">Contact Us</h1>
          <p style={{ opacity: 0.8 }}>We'd love to hear from you. Get in touch for queries or bulk orders.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
          
          {/* Contact Details */}
          <div className="glass" style={{ padding: '3rem 2rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <MapPin size={32} color="var(--primary)" style={{ flexShrink: 0 }} />
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Address</h3>
                <p style={{ opacity: 0.8 }}>Repro Services<br/>Main Road, Kadamkuan<br/>Patna, Bihar 800003<br/>India</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Phone size={32} color="var(--primary)" />
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Phone</h3>
                <p style={{ opacity: 0.8 }}>+91 93087 62244</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Mail size={32} color="var(--primary)" />
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Email</h3>
                <p style={{ opacity: 0.8 }}>contact@reproservices.in</p>
              </div>
            </div>
          </div>

          {/* Google Map Mock */}
          <div className="glass" style={{ borderRadius: '1rem', overflow: 'hidden', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--card-bg)' }}>
            <p style={{ opacity: 0.5, padding: '2rem', textAlign: 'center' }}>[ Google Maps Embed would go here ]<br/>iframe src="https://www.google.com/maps/embed..."</p>
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
