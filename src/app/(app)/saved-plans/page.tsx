import { PageHeading } from '@/components/page-heading';
import { SavedPlansClient } from './client';

export default function SavedPlansPage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Saved Plans"
        description="Review all your generated and saved account plans."
      />
      <SavedPlansClient />
    </div>
  );
}
