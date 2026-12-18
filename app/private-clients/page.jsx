import HubPage, { hubMetadata } from '@/components/HubPage';

export const metadata = hubMetadata('private-clients');

export default function Page() {
  return <HubPage hubKey="private-clients" />;
}
