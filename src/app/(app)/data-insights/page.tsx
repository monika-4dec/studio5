import { PageHeading } from '@/components/page-heading';
import { DataInsightsClient } from './client';

export default function DataInsightsPage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Dataset Insights"
        description="Visualize and analyze your uploaded dataset with AI-powered insights."
      />
      <DataInsightsClient />
    </div>
  );
}
