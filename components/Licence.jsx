import { SITE } from '@/lib/site';

export default function Licence() {
  return (
    <div className="licence">
      <div className="licence-head">
        <div className="seal" aria-hidden="true" />
        <div>
          <h2>Registered with IRDAI</h2>
          <p className="sub">Licensed by the Insurance Regulatory and Development Authority of India.</p>
        </div>
      </div>
      <dl>
        <div><dt>Registration No.</dt><dd>{SITE.regNo}</dd></div>
        <div><dt>Category</dt><dd>{SITE.category}</dd></div>
        <div><dt>Granted on</dt><dd>{SITE.licenceDate}</dd></div>
        <div className="two"><dt>Company</dt><dd>{SITE.name}</dd></div>
        <div className="cin"><dt>CIN</dt><dd>{SITE.cin}</dd></div>
        <div className="full"><dt>Registered office</dt><dd>{SITE.addressShort}</dd></div>
      </dl>
    </div>
  );
}
