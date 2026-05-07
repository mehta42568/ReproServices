"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import toast from 'react-hot-toast';

export default function BookOrderPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    quantity: '1',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const data = await res.json();
      
      if (res.ok && data.success) {
        toast.success(`Order placed successfully! ID: ${data.order.orderId}`);
        router.push(`/pay?orderId=${data.order.orderId}&amount=${data.order.amount}`);
      } else {
        toast.error(data.error || 'Failed to place order');
      }
    } catch (err) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '4rem 1.5rem', minHeight: '80vh' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 className="text-gradient">Book an Order</h1>
            <p style={{ opacity: 0.8 }}>Fill out the form below to place your printing order.</p>
          </div>

          <form onSubmit={handleSubmit} className="glass" style={{ padding: '2rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="name" style={{ fontWeight: 500 }}>Name</label>
              <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} 
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="phone" style={{ fontWeight: 500 }}>Phone Number</label>
                <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange}
                  style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="email" style={{ fontWeight: 500 }}>Email</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange}
                  style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="service" style={{ fontWeight: 500 }}>Service Needed</label>
                <select id="service" name="service" required value={formData.service} onChange={handleChange}
                  style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }}>
                  <option value="" disabled>Select a service</option>
                  <option value="Printing">Printing</option>
                  <option value="Packaging">Packaging</option>
                  <option value="Marketing Prints">Marketing Prints</option>
                  <option value="Sign Boards">Sign Boards</option>
                  <option value="School Work">School Work</option>
                  <option value="Custom Printing">Custom Printing</option>
                  <option value="Event Printing">Event Printing</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="quantity" style={{ fontWeight: 500 }}>Quantity</label>
                <input type="number" id="quantity" name="quantity" min="1" required value={formData.quantity} onChange={handleChange}
                  style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="file" style={{ fontWeight: 500 }}>File Upload (Optional)</label>
              <input type="file" id="file" name="file" 
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px dashed var(--primary)', background: 'transparent', color: 'var(--foreground)' }} />
              <small style={{ opacity: 0.6 }}>For large files, please share a Google Drive link in the message box below.</small>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="message" style={{ fontWeight: 500 }}>Message / Instructions</label>
              <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange}
                style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)', resize: 'vertical' }}></textarea>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem' }}>
              {loading ? 'Processing...' : 'Place Order'}
            </button>
          </form>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
