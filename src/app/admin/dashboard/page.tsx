"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Package, Users, IndianRupee, LogOut, CheckCircle, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Basic mock authentication check
    if (!document.cookie.includes('admin_auth=true')) {
      router.push('/admin/login');
      return;
    }
    fetchOrders();
  }, [router]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        toast.success(`Status updated to ${status}`);
        fetchOrders();
      } else {
        toast.error('Failed to update status');
      }
    } catch (err) {
      toast.error('An error occurred');
    }
  };

  const handleLogout = () => {
    document.cookie = "admin_auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push('/admin/login');
  };

  if (loading) return <div style={{ padding: '5rem', textAlign: 'center' }}>Loading dashboard...</div>;

  const totalRevenue = orders.reduce((acc, order) => acc + (order.isPaid ? order.amount : 0), 0);
  const pendingOrders = orders.filter(o => o.status !== 'Completed').length;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      {/* Admin Header */}
      <header style={{ background: 'var(--card-bg)', borderBottom: '1px solid var(--card-border)', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
        <h2 className="text-gradient" style={{ margin: 0 }}>Repro Admin</h2>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/" target="_blank" style={{ fontSize: '0.9rem', opacity: 0.8 }}>View Site</Link>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
              <Package size={24} color="var(--primary)" />
            </div>
            <div>
              <p style={{ opacity: 0.7, margin: 0, fontSize: '0.9rem' }}>Total Orders</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{orders.length}</h3>
            </div>
          </div>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
              <Clock size={24} color="#f59e0b" />
            </div>
            <div>
              <p style={{ opacity: 0.7, margin: 0, fontSize: '0.9rem' }}>Pending Orders</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{pendingOrders}</h3>
            </div>
          </div>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
              <IndianRupee size={24} color="#10b981" />
            </div>
            <div>
              <p style={{ opacity: 0.7, margin: 0, fontSize: '0.9rem' }}>Total Revenue</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>₹{totalRevenue}</h3>
            </div>
          </div>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
              <Users size={24} color="var(--secondary)" />
            </div>
            <div>
              <p style={{ opacity: 0.7, margin: 0, fontSize: '0.9rem' }}>Customers</p>
              <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{new Set(orders.map(o => o.email)).size}</h3>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="glass" style={{ borderRadius: '1rem', overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--card-border)' }}>
            <h3 style={{ margin: 0 }}>Recent Orders</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(15, 23, 42, 0.05)' }}>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, opacity: 0.8 }}>ID</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, opacity: 0.8 }}>Customer</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, opacity: 0.8 }}>Service</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, opacity: 0.8 }}>Amount</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, opacity: 0.8 }}>Status</th>
                  <th style={{ padding: '1rem 1.5rem', fontWeight: 600, opacity: 0.8 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} style={{ borderBottom: '1px solid var(--card-border)' }}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{order.orderId}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{ fontWeight: 500 }}>{order.name}</div>
                      <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>{order.email}</div>
                      <div style={{ fontSize: '0.85rem', opacity: 0.7 }}>{order.phone}</div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>{order.service} <span style={{ opacity: 0.7 }}>(x{order.quantity})</span></td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div style={{ fontWeight: 500 }}>₹{order.amount}</div>
                      <div style={{ fontSize: '0.8rem', color: order.isPaid ? '#10b981' : '#f59e0b' }}>
                        {order.isPaid ? 'Paid' : 'Unpaid'}
                      </div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '99px', 
                        fontSize: '0.85rem', 
                        background: order.status === 'Completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                        color: order.status === 'Completed' ? '#10b981' : 'var(--primary)'
                      }}>
                        {order.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <select 
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.orderId, e.target.value)}
                        style={{ padding: '0.5rem', borderRadius: '0.25rem', border: '1px solid var(--card-border)', background: 'var(--card-bg)', color: 'var(--foreground)' }}
                      >
                        <option value="Order Received">Order Received</option>
                        <option value="Designing">Designing</option>
                        <option value="Printing">Printing</option>
                        <option value="Packing">Packing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ padding: '2rem', textAlign: 'center', opacity: 0.6 }}>No orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}
