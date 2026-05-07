"use client";

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Search, Clock, CheckCircle } from 'lucide-react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId) return;

    setLoading(true);
    setError('');
    setOrderData(null);

    try {
      const res = await fetch(`/api/orders?orderId=${orderId}`);
      const data = await res.json();
      
      if (res.ok) {
        setOrderData(data.order);
      } else {
        setError(data.error || 'Order not found');
      }
    } catch (err) {
      setError('An error occurred while tracking the order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '5rem 1.5rem', minHeight: '60vh' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          
          <h1 className="text-gradient" style={{ marginBottom: '1rem' }}>Track Your Order</h1>
          <p style={{ opacity: 0.8, marginBottom: '3rem' }}>Enter your unique Order ID to see the current status.</p>

          <form onSubmit={handleTrack} style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={20} color="var(--primary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                required 
                value={orderId} 
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Enter Order ID (e.g., RS1001)"
                style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)', fontSize: '1rem' }} 
              />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '0 2rem' }}>
              {loading ? 'Tracking...' : 'Track'}
            </button>
          </form>

          {error && <div style={{ color: 'var(--accent)', marginBottom: '2rem' }}>{error}</div>}

          {orderData && (
            <div className="glass animate-fade-in" style={{ padding: '2rem', borderRadius: '1rem', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Order #{orderData.orderId}</h3>
                  <p style={{ opacity: 0.7 }}>Service: {orderData.service} (Qty: {orderData.quantity})</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ display: 'inline-block', padding: '0.25rem 0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', borderRadius: '99px', fontSize: '0.875rem', fontWeight: 600 }}>
                    {orderData.status}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Clock size={24} color={orderData.status === 'Completed' ? 'var(--foreground)' : 'var(--primary)'} />
                  <div>
                    <h4 style={{ margin: 0 }}>Estimated Time</h4>
                    <p style={{ margin: 0, opacity: 0.7 }}>{orderData.status === 'Completed' ? 'Delivered' : '2-3 Business Days'}</p>
                  </div>
                </div>

                {orderData.status === 'Completed' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#10b981' }}>
                    <CheckCircle size={24} />
                    <div>
                      <h4 style={{ margin: 0 }}>Order Complete</h4>
                      <p style={{ margin: 0, opacity: 0.7 }}>Thank you for choosing Repro Services!</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
