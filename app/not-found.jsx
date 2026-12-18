import Link from 'next/link';
import PageHero from '@/components/PageHero';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHero crumbs={[['Home', '/'], ['Page not found']]} title="This page isn't here." lead="The link may be old or mistyped.">
      <div className="btn-row">
        <Link className="btn btn-primary" href="/">Go to the home page</Link>
        <Link className="btn btn-line" href="/contact-us/">Contact us</Link>
      </div>
    </PageHero>
  );
}
