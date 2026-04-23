// client/src/NotFound.jsx
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="d-flex flex-column vh-100 justify-content-center align-items-center bg-light">
      <h1 className="display-1 fw-bold text-secondary">404</h1>
      <p className="fs-4 text-muted">Oops! The page you're looking for doesn't exist.</p>
      <Link to="/read" className="btn btn-primary shadow-sm mt-3">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;