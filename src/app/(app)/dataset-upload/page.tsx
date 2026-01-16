import { PageHeading } from '@/components/page-heading';
import { DatasetUploadClient } from './client';

export default function DatasetUploadPage() {
  return (
    <div className="space-y-8">
      <PageHeading
        title="Dataset Uploader"
        description="Upload your own datasets to use within the application."
      />
      <DatasetUploadClient />
    </div>
  );
}
