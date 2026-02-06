import { Link } from 'react-router-dom';
import Button from '../components/shared/Button';

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 text-center">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">404</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">Page not found</p>
      <Link to="/">
        <Button>Go Home</Button>
      </Link>
    </div>
  );
}
