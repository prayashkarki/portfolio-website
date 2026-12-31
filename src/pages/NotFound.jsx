import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found | Prayash Karki"
        description="The page you requested could not be found."
        path="/404"
        noIndex
      />
      <main className="page-shell not-found">
        <span className="not-found-code">404</span>
        <h1>This page took a wrong turn.</h1>
        <p>The address may be outdated, or the page may have moved.</p>
        <Link className="button" to="/">
          <ArrowLeft size={16} /> Back home
        </Link>
      </main>
    </>
  );
}
