import styled from '@emotion/styled'
import { colors } from '../../styles/colors'

export const DashboardContainer = styled.main`
  width: 100%;
  padding: 32px;
`

export const DashboardTitle = styled.h1`
  margin-bottom: 24px;
`

export const CardsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 32px;
`

//export const SummaryCardStyles = styled.div`
//  background-color: ${colors.CARD};
//  color: ${colors.WHITE};
//  padding: 24px;
//  border-radius: 12px;
//  box-shadow: 0 4px 12px ${colors.SHADOW};
//`

export const CardTitle = styled.h2`
  font-size: 18px;
  margin-bottom: 12px;
`

//export const CardValue = styled.p`
//  font-size: 28px;
//  font-weight: bold;
//`

export const TransactionSection = styled.section`
  background-color: ${colors.CARD};
  color: ${colors.WHITE};
  padding: 24px;
  border-radius: 12px;
`

export const TransactionItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid ${colors.GREY};

  &:last-child {
    border-bottom: none;
  }
`

export const TransactionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const EmptyText = styled.p`
  margin-top: 16px;
  color: ${colors.GREY};
`