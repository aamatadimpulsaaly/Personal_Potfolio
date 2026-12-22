import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, checking } = useAuth();

  if (checking) {
    return (
      <div
        className="section section--dark"
        style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}
      >
        <div className="spinner spinner--lg" aria-label="Checking session" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default ProtectedRoute;
