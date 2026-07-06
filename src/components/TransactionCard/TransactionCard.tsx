import {
  Card,
  Info,
  Category,
  Note,
  DateText,
  Amount,
} from './styles';
import type { TransactionCardProps } from './types';

export default function TransactionCard({ transaction }: TransactionCardProps) {
  const isIncome = transaction.typ === 'EINNAHME';

  return (
    <Card>
      <Info>
        <Category>{transaction.kategorie}</Category>
        <Note>{transaction.notiz}</Note>
        <DateText>{transaction.datum}</DateText>
      </Info>

      <Amount isIncome={isIncome}>
        {isIncome ? '+' : '-'}
        {transaction.betrag.toFixed(2)} €
      </Amount>
    </Card>
  );
}