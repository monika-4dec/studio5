'use client';

import { useEffect, useState } from 'react';
import { PageHeading } from '@/components/page-heading';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Activity,
  ArrowRight,
  Database,
  DollarSign,
  FileText,
  PieChart,
  Presentation,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';

type CsvData = Array<Record<string, string>>;

const features = [
  {
    title: 'Strategic Plan Generator',
    description: 'Create data-driven strategic account plans in minutes.',
    href: '/strategic-plan',
    icon: <FileText className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Dataset Uploader',
    description: 'Upload your own datasets to use within the application.',
    href: '/dataset-upload',
    icon: <Database className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Data Insights',
    description: 'Visualize and analyze your dataset with AI-powered insights.',
    href: '/data-insights',
    icon: <PieChart className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Account Planning Simulator',
    description: 'Reveal upsell opportunities and their financial impact with AI.',
    href: '/account-planning',
    icon: <Activity className="h-8 w-8 text-accent" />,
  },
  {
    title: 'EXL Solution Showcase',
    description: 'Generate and demo custom end-to-end EXL solutions.',
    href: '/solution-showcase',
    icon: <Presentation className="h-8 w-8 text-accent" />,
  },
];

export default function DashboardPage() {
  const [stats, setStats] = useState([
    {
      title: 'Total Claims',
      value: '0',
      change: 'Upload a dataset to see stats',
      icon: <Database className="h-6 w-6 text-chart-1" />,
    },
    {
      title: 'Average Claim Amount',
      value: '$0',
      change: 'Based on uploaded data',
      icon: <DollarSign className="h-6 w-6 text-chart-4" />,
    },
    {
      title: 'Approval Rate',
      value: '0%',
      change: 'Based on uploaded data',
      icon: <TrendingUp className="h-6 w-6 text-chart-2" />,
    },
    {
      title: 'Open Claims',
      value: '0',
      change: 'Claims needing attention',
      icon: <Activity className="h-6 w-6 text-chart-5" />,
    },
  ]);

  useEffect(() => {
    try {
      const savedData = localStorage.getItem('uploadedDataset');
      if (savedData) {
        const data: CsvData = JSON.parse(savedData);

        if (data.length > 0) {
          const totalClaims = data.length;

          const totalAmount = data.reduce((acc, row) => {
            const amount = parseFloat(row['Claim Amount']);
            return isNaN(amount) ? acc : acc + amount;
          }, 0);
          const avgAmount = totalClaims > 0 ? totalAmount / totalClaims : 0;

          const approvedClaims = data.filter(
            (row) => row.Status === 'Approved'
          ).length;
          const approvalRate =
            totalClaims > 0 ? (approvedClaims / totalClaims) * 100 : 0;

          const openClaims = data.filter(
            (row) => row.Status === 'Open' || row.Status === 'Pending'
          ).length;

          setStats([
            {
              title: 'Total Claims',
              value: totalClaims.toLocaleString(),
              change: 'From your uploaded dataset',
              icon: <Database className="h-6 w-6 text-chart-1" />,
            },
            {
              title: 'Average Claim Amount',
              value: `$${avgAmount.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`,
              change: `Across ${totalClaims.toLocaleString()} claims`,
              icon: <DollarSign className="h-6 w-6 text-chart-4" />,
            },
            {
              title: 'Approval Rate',
              value: `${approvalRate.toFixed(1)}%`,
              change: `${approvedClaims.toLocaleString()} approved claims`,
              icon: <TrendingUp className="h-6 w-6 text-chart-2" />,
            },
            {
              title: 'Open Claims',
              value: openClaims.toLocaleString(),
              change: 'Claims needing attention',
              icon: <Activity className="h-6 w-6 text-chart-5" />,
            },
          ]);
        }
      }
    } catch (error) {
      console.error(
        'Failed to process dashboard stats from localStorage',
        error
      );
    }
  }, []);

  return (
    <div className="space-y-8">
      <PageHeading
        title="L&A Growth Accelerator"
        description="Your command center for strategic account growth and operational excellence."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.href}
            className="group flex transform-gpu flex-col transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
          >
            <CardHeader>
              {feature.icon}
              <CardTitle className="pt-4 font-headline">
                {feature.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardContent>
              <Link
                href={feature.href}
                className="flex items-center font-semibold text-primary"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
