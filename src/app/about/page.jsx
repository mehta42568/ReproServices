import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'About Us | Repro Services',
  description: 'Learn more about Repro Services, the best printing company in Patna.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '5rem 1.5rem', minHeight: '60vh' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h1 className="text-gradient" style={{ marginBottom: '2rem' }}>About Repro Services</h1>
          
          <div className="glass" style={{ padding: '3rem', borderRadius: '1rem', textAlign: 'left', fontSize: '1.2rem', lineHeight: 1.8 }}>
            <p style={{ marginBottom: '1.5rem' }}>
              <strong>Repro Services</strong> is a Patna-based printing and branding company offering high-quality printing, packaging, and advertising solutions.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              We serve businesses, students, and organizations with fast, reliable, and affordable services. Our state-of-the-art machinery ensures that every print, from a simple business card to large flex banners, is delivered with vibrant colors and crisp details.
            </p>
            <p>
              Whether you need urgent document printing or a complete branding overhaul, we are your trusted partner in Patna. Your vision, printed to perfection.
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
