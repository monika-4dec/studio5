'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Upload, BarChart3, LineChart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type CsvData = Array<Record<string, string>>;

export function DatasetUploadClient() {
  const [csvData, setCsvData] = useState<CsvData | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      if (selectedFile.type !== 'text/csv') {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a CSV file.',
        });
        return;
      }
      setFile(selectedFile);
      setUploadComplete(false);
      setCsvData(null);
    }
  };

  const handleUpload = () => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No File Selected',
        description: 'Please select a CSV file to upload.',
      });
      return;
    }

    setLoading(true);
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as CsvData;
        setCsvData(data);
        try {
          localStorage.setItem('uploadedDataset', JSON.stringify(data));
          setUploadComplete(true);
          toast({
            title: 'File Uploaded',
            description: `${file.name} has been parsed. You can now analyze the data.`,
          });
        } catch (e) {
          console.error("Error saving to localStorage", e);
          toast({
            variant: 'destructive',
            title: 'Could not save dataset',
            description: 'Your browser may be out of space or in private mode.',
          });
        } finally {
          setLoading(false);
        }
      },
      error: (error: any) => {
        toast({
          variant: 'destructive',
          title: 'Error Parsing File',
          description: error.message,
        });
        setLoading(false);
      },
    });
  };
  
  const headers = csvData && csvData.length > 0 ? Object.keys(csvData[0]) : [];

  return (
    <div className="grid gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Upload Dataset</CardTitle>
          <CardDescription>
            Select a CSV file to upload. After uploading, you can analyze it to generate insights.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <Input type="file" accept=".csv" onChange={handleFileChange} className="max-w-xs" />
            <Button onClick={handleUpload} disabled={loading || !file}>
              <Upload className="mr-2 h-4 w-4" />
              {loading ? 'Parsing...' : 'Upload and Parse'}
            </Button>
            <Button onClick={() => router.push('/data-insights')} disabled={!uploadComplete}>
              Analyze Dataset
              <BarChart3 className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="text-sm">
            <a href="/dummy-claims-dataset.csv" download="dummy-claims-dataset.csv" className="text-primary underline">
              Download sample dataset
            </a>
          </div>
        </CardContent>
      </Card>

      {csvData && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Data Preview</CardTitle>
            <CardDescription>
              A preview of the first few rows from your dataset.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-96 overflow-auto rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    {headers.map(header => (
                      <TableHead key={header}>{header}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {csvData.slice(0, 10).map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      {headers.map(header => (
                        <TableCell key={header}>{row[header]}</TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
