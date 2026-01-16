import { PageHeading } from '@/components/page-heading';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Activity, ArrowRight, BarChart3, FileText, Presentation } from 'lucide-react';
import Link from 'next/link';

const features = [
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
  {
    title: 'Operational Visualization',
    description: 'Visualize ops, satisfaction, and issue resolution workflows.',
    href: '/operational-visualization',
    icon: <BarChart3 className="h-8 w-8 text-accent" />,
  },
  {
    title: 'Strategic Plan Generator',
    description: 'Create data-driven strategic account plans in minutes.',
    href: '/strategic-plan',
    icon: <FileText className="h-8 w-8 text-accent" />,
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
