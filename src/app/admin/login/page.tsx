"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // For demo purposes, hardcoded credentials. 
      // In production, verify against Admin table via an API route.
      if (email === 'admin@reproservices.com' && password === 'admin123') {
        document.cookie = "admin_auth=true; path=/";
        toast.success('Logged in successfully');
        router.push('/admin/dashboard');
      } else {
        toast.error('Invalid credentials');
      }
    } catch (err) {
      toast.error('Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)' }}>
      <div className="glass" style={{ width: '100%', maxWidth: '400px', padding: '3rem 2rem', borderRadius: '1rem', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ marginBottom: '0.5rem' }}>Admin Login</h1>
        <p style={{ opacity: 0.8, marginBottom: '2rem' }}>Sign in to manage your website.</p>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
          <div>
            <label htmlFor="email" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Email</label>
            <input type="email" id="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@reproservices.com"
              style={{ width: '100%', padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }} />
          </div>
          <div>
            <label htmlFor="password" style={{ fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Password</label>
            <input type="password" id="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123"
              style={{ width: '100%', padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }} />
          </div>
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
