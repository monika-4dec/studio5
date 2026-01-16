import { PageHeading } from '@/components/page-heading';
import { SolutionShowcaseClient } from './client';

export default function SolutionShowcasePage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="EXL Solution Showcase"
        description="Build and demo end-to-end EXL solutions to secure C-level buy-in."
      />
      <SolutionShowcaseClient />
    </div>
  );
}
