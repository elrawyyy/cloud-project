import { Cpu, Layers, Link as LinkIcon } from 'lucide-react';

export default function About() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="mb-4 text-center">About <span className="text-gradient">The Architecture</span></h1>
      
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div className="flex-center mb-2" style={{ justifyContent: 'flex-start' }}>
          <Layers color="#00e5ff" size={28} />
          <h2 style={{ fontSize: '1.5rem' }}>Frontend</h2>
        </div>
        <p className="text-muted" style={{ lineHeight: '1.6' }}>
          The user interface is built using Next.js App Router and React. We have completely eschewed generic CSS frameworks in favor of a handcrafted, highly optimized Vanilla CSS stylesheet. This empowers granular control over the glassmorphism effects, dynamic color gradients, and performant CSS animations.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <div className="flex-center mb-2" style={{ justifyContent: 'flex-start' }}>
          <Cpu color="#bd00ff" size={28} />
          <h2 style={{ fontSize: '1.5rem' }}>Backend API</h2>
        </div>
        <p className="text-muted" style={{ lineHeight: '1.6' }}>
          Next.js route handlers (/api/aws) serve as our secure backend proxy. By interacting with the aws-sdk/client-s3 on the server, we guarantee that critical AWS Access Keys stay entirely out of the browser environment.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div className="flex-center mb-2" style={{ justifyContent: 'flex-start' }}>
          <LinkIcon color="#00e5ff" size={28} />
          <h2 style={{ fontSize: '1.5rem' }}>AWS Connectivity</h2>
        </div>
        <p className="text-muted" style={{ lineHeight: '1.6' }}>
          The application seamlessly authenticates with the AWS Cloud using IAM user credentials configured in your environment variables. The API is designed to handle credential absence gracefully, providing a seamless fallback experience.
        </p>
      </div>
    </div>
  );
}
