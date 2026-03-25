'use client';

import { useEffect, useState } from 'react';
import { HardDrive, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';

interface Bucket {
  Name: string;
  CreationDate: string;
}

interface ApiResponse {
  success: boolean;
  isMock?: boolean;
  message?: string;
  buckets?: Bucket[];
  error?: string;
}

export default function Dashboard() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAWSData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/aws');
      const json = await res.json();
      setData(json);
    } catch (err) {
      setData({ success: false, error: 'Network error occurred while fetching AWS data.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAWSData();
  }, []);

  return (
    <div style={{ padding: '1rem 0' }}>
      <div className="flex-center" style={{ justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1>AWS <span className="text-gradient">Dashboard</span></h1>
        <button onClick={fetchAWSData} className="btn-secondary" disabled={loading}>
          <RefreshCw size={18} className={loading ? 'skeleton text-muted' : ''} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="grid-cards">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card glass-panel skeleton" style={{ height: '140px' }} />
          ))}
        </div>
      ) : data?.success ? (
        <>
          <div className="glass-panel mb-4" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: `4px solid ${data.isMock ? '#bd00ff' : '#00e5ff'}` }}>
            {data.isMock ? <AlertCircle color="#bd00ff" size={32} /> : <CheckCircle2 color="#00e5ff" size={32} />}
            <div>
              <h3 style={{ marginBottom: '0.25rem' }}>{data.isMock ? 'Demo Mode Active' : 'Connected to AWS'}</h3>
              <p className="text-muted text-sm">{data.message}</p>
            </div>
          </div>

          <h2>Your S3 Buckets</h2>
          <div className="grid-cards">
            {data.buckets && data.buckets.length > 0 ? (
              data.buckets.map((bucket) => (
                <div key={bucket.Name} className="card glass-panel">
                  <div className="flex-center mb-2" style={{ justifyContent: 'flex-start' }}>
                    <HardDrive color="#00e5ff" size={24} />
                    <h3 style={{ fontSize: '1.1rem', wordBreak: 'break-all' }}>{bucket.Name}</h3>
                  </div>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                    Created: {new Date(bucket.CreationDate).toLocaleDateString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-muted">No buckets found in this account.</p>
            )}
          </div>
        </>
      ) : (
        <div className="glass-panel" style={{ padding: '2rem', borderLeft: '4px solid #ff3366' }}>
          <div className="flex-center mb-2" style={{ justifyContent: 'flex-start' }}>
            <AlertCircle color="#ff3366" size={24} />
            <h3 style={{ color: '#ff3366' }}>Connection Error</h3>
          </div>
          <p className="text-muted">{data?.error}</p>
        </div>
      )}
    </div>
  );
}
