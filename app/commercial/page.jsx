import HubPage, { hubMetadata } from '@/components/HubPage';

export const metadata = hubMetadata('commercial');

export default function Page() {
  return <HubPage hubKey="commercial" />;
}
