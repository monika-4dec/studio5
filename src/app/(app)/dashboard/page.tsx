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
  BarChart3,
  Database,
  DollarSign,
  FileText,
  PieChart,
  Presentation,
  Smile,
  TrendingUp,
  Zap,
  Archive,
} from 'lucide-react';
import Link from 'next/link';

const stats = [
  {
    title: 'Annual Revenue Growth',
    value: '15.2%',
    change: '+2.5% from last quarter',
    icon: <TrendingUp className="h-6 w-6 text-green-500" />,
  },
  {
    title: 'Client Satisfaction (CSAT)',
    value: '97%',
    change: '+1.2% from last month',
    icon: <Smile className="h-6 w-6 text-blue-500" />,
  },
  {
    title: 'Upsell Opportunities',
    value: '24',
    change: '5 new this week',
    icon: <DollarSign className="h-6 w-6 text-yellow-500" />,
  },
  {
    title: 'Operational Efficiency',
    value: '88%',
    change: 'Target: 90%',
    icon: <Zap className="h-6 w-6 text-purple-500" />,
  },
];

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
    title: 'Saved Plans',
    description: 'Review and manage your saved account plans.',
    href: '/saved-plans',
    icon: <Archive className="h-8 w-8 text-accent" />,
  },
  {
    title: 'EXL Solution Showcase',
    description: 'Generate and demo custom end-to-end EXL solutions.',
    href: '/solution-showcase',
    icon: <Presentation className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Operational Visualization',
    description: 'Visualize ops, satisfaction, and issue resolution workflows.',
    href: '/operational-visualization',
    icon: <BarChart3 className="h-8 w-8 text-accent" />,
  },
];

export default function DashboardPage() {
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
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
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
              <CardTitle className="pt-4 font-headline">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardContent>
              <Link href={feature.href} className="flex items-center font-semibold text-primary">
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
