import { PageHeading } from '@/components/page-heading';
import { StrategicPlanClient } from './client';

export default function StrategicPlanPage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Strategic Plan Generator"
        description="Leverage AI to create comprehensive strategic account plans in seconds."
      />
      <StrategicPlanClient />
    </div>
  );
}
