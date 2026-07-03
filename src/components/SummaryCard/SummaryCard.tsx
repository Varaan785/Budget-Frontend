import { CardContainer, CardTitle, CardValue } from './styles';
import type { SummaryCardProps } from './types';

export default function SummaryCard({ title, value }: SummaryCardProps) {
  return (
    <CardContainer>
      <CardTitle>{title}</CardTitle>
      <CardValue>{value}</CardValue>
    </CardContainer>
  );
}