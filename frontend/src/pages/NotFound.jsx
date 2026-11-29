import { Link } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';

export default function NotFound() {
  return (
    <main className="not-found">
      <BrandMark />
      <h1>This page is still a blank canvas</h1>
      <p>We couldn&rsquo;t find what you were looking for. Let&rsquo;s head back to the studio.</p>
      <Link to="/" className="btn btn--primary">
        Back to the studio
      </Link>
    </main>
  );
}
