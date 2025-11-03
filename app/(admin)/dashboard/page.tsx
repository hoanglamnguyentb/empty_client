'use client';

import { auth } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await auth.me();
        if (res.success) {
          setEmail(res.data);
        }
      } catch (err) {
        console.error('Not authenticated:', err);
      }
    }
    loadUser();
  }, []);

  const handleLogout = () => {
    auth.logout();
    router.push('/auth/login');
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Dashboard</h1>

      {email ? (
        <>
          <p>Welcome: {email}</p>

          <button
            onClick={handleLogout}
            style={{
              marginTop: 16,
              padding: '8px 16px',
              background: '#e53935',
              border: 'none',
              borderRadius: 6,
              color: 'white',
              cursor: 'pointer',
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <p>Loading user...</p>
      )}
    </div>
  );
}
