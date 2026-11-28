import { Link } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';

export default function NotFound() {
  return (
    <main className="not-found">
      <BrandMark />
      <h1>Off the map</h1>
      <p>This trail doesn&rsquo;t lead anywhere. Let&rsquo;s get you back to basecamp.</p>
      <Link to="/" className="btn btn--primary">
        Return to basecamp
      </Link>
    </main>
  );
}
