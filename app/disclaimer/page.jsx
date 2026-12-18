import LegalPage from '@/components/LegalPage';
import { SITE } from '@/lib/site';

export const metadata = { title: 'Disclaimer', description: 'Disclaimer for the FulSecure Insurance Brokers website.', alternates: { canonical: '/disclaimer/' } };

export default function Disclaimer() {
  return (
    <LegalPage title="Disclaimer">
      <p>{SITE.name} is an insurance broker registered with the Insurance Regulatory and Development Authority of India (IRDAI) as a {SITE.category}, Registration No. {SITE.regNo}, granted on {SITE.licenceDate}. CIN: {SITE.cin}.</p>
      <h2>We are a broker, not an insurer</h2>
      <p>FulSecure does not underwrite any risk or issue insurance policies. All policies are issued by insurance companies. The insurer is solely responsible for underwriting, policy terms and claim settlement.</p>
      <h2>Information on this website</h2>
      <p>Product descriptions on this website are summaries meant to help you understand the type of cover. They are not the policy contract. Cover, exclusions, waiting periods and premiums differ between insurers and plans. Read the policy wording, prospectus and sales brochure carefully before concluding a sale.</p>
      <h2>Insurance is the subject matter of solicitation</h2>
      <p>Buying insurance is a voluntary decision. Tax benefits mentioned are subject to changes in tax laws and your individual circumstances.</p>
      <h2>Beware of spurious calls</h2>
      <p>IRDAI is not involved in activities like selling insurance policies, announcing bonus or investment of premiums. Public receiving such phone calls are requested to lodge a police complaint.</p>
      <h2>External links</h2>
      <p>This website may link to other websites, such as insurer and regulator sites. We are not responsible for their content.</p>
    </LegalPage>
  );
}
