import { SITE } from '@/lib/site';

export default function Licence() {
  return (
    <div className="licence">
      <div className="seal" aria-hidden="true" />
      <h2>Registered with IRDAI</h2>
      <p className="sub">Every insurance broker in India must hold a licence from the Insurance Regulatory and Development Authority of India. These are our details as issued.</p>
      <dl>
        <div><dt>Registration No.</dt><dd>{SITE.regNo}</dd></div>
        <div><dt>Category</dt><dd>{SITE.category}</dd></div>
        <div><dt>Granted on</dt><dd>{SITE.licenceDate}</dd></div>
        <div className="full"><dt>Company</dt><dd>{SITE.name}</dd></div>
        <div><dt>CIN</dt><dd>{SITE.cin}</dd></div>
        <div className="full" style={{ gridColumn: 'span 2' }}><dt>Registered office</dt><dd>{SITE.addressShort}</dd></div>
      </dl>
    </div>
  );
}
