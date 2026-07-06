 import TransactionCard from '../TransactionCard/TransactionCard';
import { Section, Title, EmptyText, List } from './styles';

import type { TransactionListProps } from './types';

export default function TransactionList({ transactions }: TransactionListProps) {
  return (
    <Section>
      <Title>Letzte Transaktionen</Title>

      {transactions.length === 0 ? (
        <EmptyText>Keine Transaktionen vorhanden.</EmptyText>
      ) : (
        <List>
          {transactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
              transaction={transaction}
            />
          ))}
        </List>
      )}
    </Section>
  );
}