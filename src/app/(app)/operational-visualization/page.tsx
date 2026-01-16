import { PageHeading } from '@/components/page-heading';
import { OperationalVisualizationClient } from './client';

export default function OperationalVisualizationPage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Operational Visualization"
        description="Visualize multi-site operations, client satisfaction, and issue resolution workflows."
      />
      <OperationalVisualizationClient />
    </div>
  );
}
