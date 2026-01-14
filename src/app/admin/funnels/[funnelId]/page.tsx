import FunnelEditClient from './FunnelEditClient';

export default async function FunnelEditPage({
  params,
}: {
  params: Promise<{ funnelId: string }>;
}) {
  const { funnelId } = await params;
  
  return <FunnelEditClient funnelId={funnelId} />;
}
