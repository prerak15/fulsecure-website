import PageHero from './PageHero';

export default function LegalPage({ title, children }) {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], [title]]} title={title} />
      <section className="section"><div className="wrap prose">{children}</div></section>
    </>
  );
}

export const Phone = ({ site }) => (site.phoneHref ? <a href={site.phoneHref}>{site.phone}</a> : <>{site.phone}</>);
