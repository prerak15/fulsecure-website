import LegalPage, { Phone } from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Privacy policy', description: 'How FulSecure Insurance Brokers collects, uses and protects your personal data.', alternates: { canonical: '/privacy-policy/' } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy">
      <p className="updated">Last updated: 21 December 2026</p>
      <p>{SITE.name} ("FulSecure", "we") respects your privacy. This policy explains what personal data we collect, why we collect it and how we protect it, in line with the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000 and IRDAI regulations.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Contact details you give us: name, mobile number, email address and city.</li>
        <li>Details needed to arrange insurance: age, health information, vehicle details, business information and existing policies.</li>
        <li>For POSP applicants: PAN, Aadhaar, educational qualification, bank details and photograph, collected only during onboarding.</li>
        <li>Basic technical data when you visit the website, such as browser type and pages visited.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To answer your enquiry and give you insurance quotes.</li>
        <li>To share your proposal with insurers so they can underwrite and issue a policy.</li>
        <li>To service your policy, handle renewals and support your claims.</li>
        <li>To process POSP applications, training and appointment.</li>
        <li>To meet our legal and regulatory obligations.</li>
      </ul>
      <h2>Who we share it with</h2>
      <p>We share your data only with insurers, third-party administrators, surveyors and service providers who need it to arrange or service your insurance, and with regulators or authorities when the law requires it. We do not sell your personal data.</p>
      <h2>Calls and messages</h2>
      <p>When you submit a form and give consent, we may contact you by call, SMS, WhatsApp or email about your enquiry, even if your number is registered on the National Do Not Call registry. You can withdraw this consent at any time by writing to us.</p>
      <h2>How long we keep it</h2>
      <p>We keep policy and claim records for as long as IRDAI regulations require. Enquiries that do not lead to a policy are deleted when they are no longer needed.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete your personal data, or withdraw consent, by emailing <a href={`mailto:${SITE.privacyEmail}`}>{SITE.privacyEmail}</a>. We will respond within the time set by law.</p>
      <h2>Security</h2>
      <p>We use reasonable technical and organisational measures to protect your data against loss, misuse and unauthorised access.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: {SITE.grievanceOfficer}, {SITE.grievanceTitle}, {SITE.address}. Email <a href={`mailto:${SITE.grievanceEmail}`}>{SITE.grievanceEmail}</a>, phone <Phone site={SITE} />.</p>
    </LegalPage>
  );
}
