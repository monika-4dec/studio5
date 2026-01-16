export const satisfactionData = [
  { month: 'Jan', satisfaction: 82 },
  { month: 'Feb', satisfaction: 85 },
  { month: 'Mar', satisfaction: 88 },
  { month: 'Apr', satisfaction: 86 },
  { month: 'May', satisfaction: 90 },
  { month: 'Jun', satisfaction: 92 },
  { month: 'Jul', satisfaction: 91 },
  { month: 'Aug', satisfaction: 93 },
  { month: 'Sep', satisfaction: 95 },
  { month: 'Oct', satisfaction: 94 },
  { month: 'Nov', satisfaction: 96 },
  { month: 'Dec', satisfaction: 97 },
];

export const issuesData = [
  { id: 'IS-1234', title: 'Claim processing delay', status: 'In Progress', priority: 'High', assignedTo: 'John Doe', site: 'Manila, PH' },
  { id: 'IS-1235', title: 'Incorrect payout amount', status: 'Open', priority: 'High', assignedTo: 'Jane Smith', site: 'Pune, IN' },
  { id: 'IS-1236', title: 'System access issue for new hire', status: 'Resolved', priority: 'Medium', assignedTo: 'Peter Jones', site: 'Bogotá, CO' },
  { id: 'IS-1237', title: 'Client reporting discrepancy', status: 'In Progress', priority: 'Low', assignedTo: 'Mary Johnson', site: 'Manila, PH' },
  { id: 'IS-1238', title: 'Network outage at Pune site', status: 'Resolved', priority: 'Critical', assignedTo: 'System Admin', site: 'Pune, IN' },
  { id: 'IS-1239', title: 'Customer complaint escalation', status: 'Open', priority: 'High', assignedTo: 'Sarah Lee', site: 'Bogotá, CO' },
];

export type Issue = typeof issuesData[0];
