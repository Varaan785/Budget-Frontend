import styled from '@emotion/styled';

export const Card = styled.article`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Category = styled.strong`
  color: #0f172a;
`;

export const Note = styled.span`
  color: #64748b;
  font-size: 14px;
`;

export const DateText = styled.small`
  color: #94a3b8;
`;

export const Amount = styled.strong<{ isIncome: boolean }>`
  color: ${({ isIncome }) => (isIncome ? '#16a34a' : '#dc2626')};
`;