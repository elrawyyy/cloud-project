import Link from 'next/link';
import { ArrowRight, Server, Database, Shield } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ padding: '2rem 0' }}>
      <header className="text-center" style={{ marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }} className="animate-fade-in">
          Connect Your Cloud With <br />
          <span className="text-gradient">Elegance and Speed</span>
        </h1>
        <p className="text-muted animate-fade-in delay-100" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', marginBottom: '2rem' }}>
          Experience a seamlessly integrated AWS dashboard wrapped in a beautiful, highly responsive glassmorphism UI.
        </p>
        <div className="flex-center animate-fade-in delay-200">
          <Link href="/dashboard" className="btn-primary">
            View Dashboard <ArrowRight size={18} />
          </Link>
          <Link href="/about" className="btn-secondary">
            Learn More
          </Link>
        </div>
      </header>
      
      <section className="grid-cards animate-fade-in delay-300">
        <div className="card glass-panel flex-center" style={{ flexDirection: 'column' }}>
          <Server size={40} color="#00e5ff" className="mb-2" />
          <h3>Serverless Scale</h3>
          <p className="text-muted text-center" style={{ marginTop: '0.5rem' }}>Powered by Next.js API Routes interacting securely with AWS resources.</p>
        </div>
        <div className="card glass-panel flex-center" style={{ flexDirection: 'column' }}>
          <Database size={40} color="#bd00ff" className="mb-2" />
          <h3>Direct Integration</h3>
          <p className="text-muted text-center" style={{ marginTop: '0.5rem' }}>Leveraging the official AWS SDK v3 for optimized API calls.</p>
        </div>
        <div className="card glass-panel flex-center" style={{ flexDirection: 'column' }}>
          <Shield size={40} color="#00e5ff" className="mb-2" />
          <h3>Secure By Default</h3>
          <p className="text-muted text-center" style={{ marginTop: '0.5rem' }}>Server-side secrets management. Credentials never leak to the client.</p>
        </div>
      </section>
    </div>
  );
}
