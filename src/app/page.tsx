import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ArrowRight, Star, Truck, ShieldCheck, Printer } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section style={{ 
          minHeight: '80vh', 
          display: 'flex', 
          alignItems: 'center', 
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px',
            background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%', zIndex: -1
          }}></div>
          <div style={{
            position: 'absolute', bottom: '-10%', left: '-5%', width: '400px', height: '400px',
            background: 'var(--secondary)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%', zIndex: -1
          }}></div>

          <div className="container animate-fade-in" style={{ textAlign: 'center', maxWidth: '800px' }}>
            <div style={{ display: 'inline-block', padding: '0.5rem 1rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: '99px', marginBottom: '1.5rem', fontWeight: 600, color: 'var(--primary)' }}>
              Branding | Printing | Advertising
            </div>
            
            <h1 style={{ marginBottom: '1.5rem' }}>
              High-Quality <span className="text-gradient">Printing Solutions</span> in Patna
            </h1>
            
            <p style={{ fontSize: '1.25rem', opacity: 0.8, marginBottom: '2.5rem' }}>
              We serve businesses, students, and organizations with fast, reliable, and affordable services. Your vision, printed to perfection.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/book" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Book Order <ArrowRight size={20} />
              </Link>
              <Link href="/track" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Track Order
              </Link>
              <Link href="/pay" className="btn glass" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Pay Now
              </Link>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="container" style={{ padding: '5rem 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="text-gradient">Our Services</h2>
            <p style={{ opacity: 0.8 }}>Everything you need under one roof</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { id: 'printing', title: 'Printing', desc: 'High-quality document and bulk printing.', icon: Printer },
              { id: 'packaging', title: 'Packaging', desc: 'Custom boxes, labels, and product packaging.', icon: Truck },
              { id: 'marketing', title: 'Marketing Prints', desc: 'Flyers, brochures, and promotional materials.', icon: Star },
              { id: 'signboards', title: 'Sign Boards', desc: 'Eye-catching glow signs and flex banners.', icon: ShieldCheck }
            ].map((service) => (
              <div key={service.id} className="glass" style={{ padding: '2rem', borderRadius: '1rem', transition: 'transform 0.3s', cursor: 'pointer' }}>
                <service.icon size={40} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{service.title}</h3>
                <p style={{ opacity: 0.8 }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--card-border)', borderBottom: '1px solid var(--card-border)', padding: '5rem 0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2>What Our Customers Say</h2>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {[
                { id: 'rahul', name: 'Rahul K.', text: '"Best printing service in Patna. Highly recommended!"', rating: 5 },
                { id: 'priya', name: 'Priya S.', text: '"Fast delivery and great quality. The colors popped perfectly."', rating: 5 },
                { id: 'amit', name: 'Amit D.', text: '"Affordable prices for bulk printing. Very professional team."', rating: 4 }
              ].map((review) => (
                <div key={review.id} style={{ background: 'var(--background)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
                  <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '1rem', color: '#f59e0b' }}>
                    {Array.from({ length: review.rating }).map((_, j) => <Star key={`${review.id}-star-${j}`} size={20} fill="currentColor" />)}
                  </div>
                  <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1rem' }}>{review.text}</p>
                  <p style={{ fontWeight: 600, color: 'var(--primary)' }}>- {review.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
