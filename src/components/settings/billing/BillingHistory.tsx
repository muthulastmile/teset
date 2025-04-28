import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { typography } from '@/lib/constants/typography';

const transactions = [
  {
    date: '2024-03-20',
    description: 'Monthly Pro Plan',
    amount: '$29.99',
    status: 'Paid',
  },
  {
    date: '2024-02-20',
    description: 'Monthly Pro Plan',
    amount: '$29.99',
    status: 'Paid',
  },
];

export function BillingHistory() {
  return (
    <div className="space-y-4">
      <h3 className={typography.heading.card}>Payment History</h3>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.date}>
              <TableCell>{transaction.date}</TableCell>
              <TableCell>{transaction.description}</TableCell>
              <TableCell>{transaction.amount}</TableCell>
              <TableCell>{transaction.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}