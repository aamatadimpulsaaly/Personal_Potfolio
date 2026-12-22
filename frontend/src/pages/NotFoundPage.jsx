import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <main className="admin-auth-page">
      <div style={{ textAlign: 'center', maxWidth: '460px' }}>
        <p style={{ fontSize: '4.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--accent-primary)', lineHeight: 1 }}>
          404
        </p>
        <h1 style={{ fontSize: '1.8rem', margin: '0.75rem 0 0.65rem' }}>Page not found</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.8rem' }}>
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={16} />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
