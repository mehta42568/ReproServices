"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import toast from 'react-hot-toast';

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get('orderId') || '';
  const initialAmount = searchParams.get('amount') || '';

  const [orderId, setOrderId] = useState(initialOrderId);
  const [amount, setAmount] = useState(initialAmount);
  const [loading, setLoading] = useState(false);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId || !amount) {
      toast.error('Please provide Order ID and Amount');
      return;
    }

    setLoading(true);
    
    // MOCK RAZORPAY INTEGRATION
    setTimeout(() => {
      setLoading(false);
      toast.success('Payment Successful! (Mock)');
      // In a real integration, we'd open Razorpay checkout here.
      // After success, we'd call an API to update order.isPaid to true.
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '5rem 1.5rem', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass" style={{ width: '100%', maxWidth: '450px', padding: '3rem 2rem', borderRadius: '1.5rem', textAlign: 'center' }}>
          
          <h1 className="text-gradient" style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>Secure Payment</h1>
          <p style={{ opacity: 0.8, marginBottom: '2.5rem' }}>Enter your order details to pay securely via Razorpay.</p>

          <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
              <label htmlFor="orderId" style={{ fontWeight: 500 }}>Order ID</label>
              <input type="text" id="orderId" required value={orderId} onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g., RS1001"
                style={{ padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)', fontSize: '1rem' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
              <label htmlFor="amount" style={{ fontWeight: 500 }}>Amount (₹)</label>
              <input type="number" id="amount" required value={amount} onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                style={{ padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)', fontSize: '1rem' }} />
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.1rem', width: '100%' }}>
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
            
          </form>

          <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: 0.6, fontSize: '0.9rem' }}>
            <span>🔒 Secured by Razorpay</span>
          </div>

        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
