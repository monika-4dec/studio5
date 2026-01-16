import { PageHeading } from '@/components/page-heading';
import { AccountPlanningClient } from './client';

export default function AccountPlanningPage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Account Planning Simulator"
        description="Identify upsell opportunities and their potential financial impact using AI."
      />
      <AccountPlanningClient />
    </div>
  );
}
