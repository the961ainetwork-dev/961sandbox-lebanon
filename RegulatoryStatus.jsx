import React from 'react';
import { Link } from 'react-router-dom';
import CedarMark from '../components/CedarMark.jsx';

export default function NotFound() {
  return (
    <section style={{ padding: '6rem 0', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <CedarMark size={80} color="var(--copper-500)" style={{ margin: '0 auto', opacity: 0.6 }} />
        <div className="kicker" style={{ marginTop: '2rem', justifyContent: 'center' }}>404 · Endpoint not found</div>
        <h1 style={{ marginTop: '1.5rem', fontSize: 'clamp(2.4rem, 6vw, 4rem)' }}>
          This route isn't on the <em style={{ color: 'var(--copper-300)' }}>sovereign</em> map.
        </h1>
        <p style={{ marginTop: '1.2rem', maxWidth: '44ch', marginLeft: 'auto', marginRight: 'auto' }}>
          The resource you requested doesn't exist in the L-Cloud sandbox registry. Return to the Command Center or the Overview.
        </p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--primary">Overview →</Link>
          <Link to="/command" className="btn">Command Center</Link>
        </div>
      </div>
    </section>
  );
}
