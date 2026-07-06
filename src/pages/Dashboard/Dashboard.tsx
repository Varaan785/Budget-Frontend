import { useEffect, useState } from 'react';
import { getTransactions } from '../../api/transactionApi';
import SummaryCard from '../../components/SummaryCard/SummaryCard';
import {
  CardsGrid,
  CardTitle,
  DashboardContainer,
  DashboardTitle,
  EmptyText,
  TransactionInfo,
  TransactionItem,
  TransactionSection,
} from './styles';
import type { Transaction } from './types';

function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    getTransactions().then((data) => {
      setTransactions(data);
    });
  }, []);

  const income = transactions
    .filter((transaction) => transaction.typ === 'EINNAHME')
    .reduce((sum, transaction) => sum + transaction.betrag, 0);

  const expenses = transactions
    .filter((transaction) => transaction.typ === 'AUSGABE')
    .reduce((sum, transaction) => sum + transaction.betrag, 0);

  const balance = income - expenses;

  return (
    <DashboardContainer>
      <DashboardTitle>💰 Finanz-Dashboard</DashboardTitle>

      <CardsGrid>
        <SummaryCard title="Kontostand" value={`${balance.toFixed(2)} €`} />
        <SummaryCard title="Einnahmen" value={`${income.toFixed(2)} €`} />
        <SummaryCard title="Ausgaben" value={`${expenses.toFixed(2)} €`} />
      </CardsGrid>

      <TransactionSection>
        <CardTitle>Letzte Transaktionen</CardTitle>

        {transactions.length === 0 ? (
          <EmptyText>Keine Transaktionen vorhanden.</EmptyText>
        ) : (
          transactions.map((transaction) => (
            <TransactionItem key={transaction.id}>
              <TransactionInfo>
                <strong>{transaction.kategorie}</strong>
                <span>{transaction.notiz}</span>
                <small>{transaction.datum}</small>
              </TransactionInfo>

              <strong>
                {transaction.typ === 'EINNAHME' ? '+' : '-'}
                {transaction.betrag.toFixed(2)} €
              </strong>
            </TransactionItem>
          ))
        )}
      </TransactionSection>
    </DashboardContainer>
  );
}

export default Dashboard;