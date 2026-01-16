'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { issuesData, satisfactionData, type Issue } from './mock-data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { TrendingUp, Map, ListTodo } from 'lucide-react';

export function OperationalVisualizationClient() {
  const mapImage = PlaceHolderImages.find(img => img.id === 'world-map');

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Map className="h-5 w-5 text-primary" />Multi-Site Operations</CardTitle>
            <CardDescription>Global delivery footprint and performance.</CardDescription>
          </CardHeader>
          <CardContent>
            {mapImage && (
              <div className="aspect-[2/1] w-full overflow-hidden rounded-lg border">
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  width={1200}
                  height={600}
                  className="h-full w-full object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5 text-primary" />Client Satisfaction (CSAT)</CardTitle>
            <CardDescription>Monthly trend of client satisfaction scores.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} domain={[80, 100]} tickFormatter={(value) => `${value}%`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Line type="monotone" dataKey="satisfaction" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><ListTodo className="h-5 w-5 text-primary" />Issue Resolution Workflow</CardTitle>
          <CardDescription>Live tracker for open issues and their resolution status.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Site</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {issuesData.map((issue: Issue) => (
                <TableRow key={issue.id}>
                  <TableCell className="font-medium">{issue.id}</TableCell>
                  <TableCell>{issue.title}</TableCell>
                  <TableCell>
                    <Badge variant={issue.status === 'Resolved' ? 'secondary' : 'default'} className={cn(
                      issue.status === 'Open' && 'bg-red-500 text-white',
                      issue.status === 'In Progress' && 'bg-yellow-500 text-white',
                    )}>
                      {issue.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                     <Badge variant="outline" className={cn(
                        issue.priority === 'High' && 'border-red-500 text-red-500',
                        issue.priority === 'Critical' && 'border-red-700 bg-red-100 text-red-700',
                        issue.priority === 'Medium' && 'border-yellow-500 text-yellow-500'
                     )}>
                        {issue.priority}
                     </Badge>
                  </TableCell>
                  <TableCell>{issue.assignedTo}</TableCell>
                  <TableCell>{issue.site}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
