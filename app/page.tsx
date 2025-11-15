'use client';

import { useState } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const testEmail = async () => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/test-email');
      const data = await response.json();

      if (data.success) {
        setMessage(`✅ Test email sent successfully! Check sweyjotdhillon@gmail.com`);
      } else {
        setError(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setError(`❌ Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const triggerCron = async () => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/cron');
      const data = await response.json();

      if (data.success) {
        setMessage(`✅ Price tracked and email sent! Total value: ₹${data.data.totalValue.toLocaleString('en-IN')}`);
      } else {
        setError(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setError(`❌ Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '40px',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: '#333',
          textAlign: 'center'
        }}>
          📊 LTC Price Tracker
        </h1>
        <p style={{
          color: '#666',
          textAlign: 'center',
          marginBottom: '30px',
          fontSize: '14px'
        }}>
          Daily Litecoin price monitoring at 4 PM IST
        </p>

        <div style={{
          backgroundColor: '#f8f9fa',
          borderRadius: '12px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '15px',
            color: '#333'
          }}>
            ⚙️ Configuration
          </h2>
          <div style={{ fontSize: '14px', color: '#555', lineHeight: '1.8' }}>
            <div><strong>Holdings:</strong> 2,000 LTC</div>
            <div><strong>Report Time:</strong> 4:00 PM IST Daily</div>
            <div><strong>Email:</strong> sweyjotdhillon@gmail.com</div>
            <div><strong>Currency:</strong> Indian Rupees (₹)</div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#fff3cd',
          border: '1px solid #ffc107',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '25px',
          fontSize: '13px',
          color: '#856404'
        }}>
          <strong>⚠️ Setup Required:</strong> Configure environment variables in Vercel for email functionality.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            onClick={triggerCron}
            disabled={loading}
            style={{
              backgroundColor: '#667eea',
              color: 'white',
              padding: '14px 24px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s'
            }}
          >
            {loading ? '⏳ Processing...' : '🚀 Trigger Price Check & Email'}
          </button>

          <button
            onClick={testEmail}
            disabled={loading}
            style={{
              backgroundColor: '#6c757d',
              color: 'white',
              padding: '14px 24px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
              transition: 'all 0.2s'
            }}
          >
            {loading ? '⏳ Processing...' : '📧 Send Test Email'}
          </button>
        </div>

        {message && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#d4edda',
            border: '1px solid #c3e6cb',
            borderRadius: '8px',
            color: '#155724',
            fontSize: '14px'
          }}>
            {message}
          </div>
        )}

        {error && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            backgroundColor: '#f8d7da',
            border: '1px solid #f5c6cb',
            borderRadius: '8px',
            color: '#721c24',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        <div style={{
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #e0e0e0',
          fontSize: '12px',
          color: '#999',
          textAlign: 'center'
        }}>
          <p style={{ margin: '5px 0' }}>
            <strong>Automatic Scheduling:</strong> Set up Vercel Cron Job
          </p>
          <p style={{ margin: '5px 0' }}>
            Endpoint: <code>/api/cron</code> at <code>30 10 * * *</code> (4:00 PM IST)
          </p>
        </div>
      </div>
    </div>
  );
}
