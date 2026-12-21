import LegalPage, { Phone } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Grievance redressal policy', description: 'How to raise a complaint with FulSecure Insurance Brokers and how we resolve it.', alternates: { canonical: '/grievance-redressal-policy/' } };

export default function Grievance() {
  return (
    <LegalPage title="Grievance redressal policy">
      <p>We want every client to be treated fairly. If you are unhappy with our service, tell us and we will put it right.</p>
      <h2>How to raise a complaint</h2>
      <p>Write to our {SITE.grievanceTitle} with your name, policy number (if any) and a short description of the problem.</p>
      <ul>
        <li><strong>{SITE.grievanceTitle}:</strong> {SITE.grievanceOfficer}</li>
        <li><strong>Email:</strong> <a href={`mailto:${SITE.grievanceEmail}`}>{SITE.grievanceEmail}</a></li>
        <li><strong>Phone:</strong> <Phone site={SITE} /></li>
        <li><strong>Post:</strong> {SITE.name}, {SITE.address}</li>
      </ul>
      <h2>What we will do</h2>
      <ol>
        <li>Acknowledge your complaint within 3 working days and give you a reference number.</li>
        <li>Investigate and, where the complaint concerns an insurer, take it up with them on your behalf.</li>
        <li>Send you a written resolution within 14 days of receiving the complaint.</li>
      </ol>
      <h2>If you are not satisfied</h2>
      <p>If you are not satisfied with our response, or do not hear from us within 14 days, you can escalate:</p>
      <ul>
        <li><strong>IRDAI Bima Bharosa:</strong> register your complaint at <a href="https://bimabharosa.irdai.gov.in" target="_blank" rel="noopener">bimabharosa.irdai.gov.in</a>, or call the IRDAI toll-free number 155255 or 1800 4254 732.</li>
        <li><strong>Insurance Ombudsman:</strong> for complaints about claims and policy terms against an insurer, you may approach the Insurance Ombudsman. Details are at <a href="https://www.cioins.co.in" target="_blank" rel="noopener">cioins.co.in</a>.</li>
      </ul>
    </LegalPage>
  );
}
