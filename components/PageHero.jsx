import Crumbs from './Crumbs';

export default function PageHero({ crumbs, title, lead, children, icon }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Crumbs items={crumbs} />
        {icon ? (
          <div className="title-row">
            <span className="title-ic">{icon}</span>
            <h1>{title}</h1>
          </div>
        ) : (
          <h1>{title}</h1>
        )}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
