import styled from '@emotion/styled';

export const HomeContainer = styled.main`
  min-height: 100vh;
  padding: 64px;
  background: #f8fafc;
  color: #0f172a;
`;

export const HeroSection = styled.section`
  max-width: 760px;
  margin-bottom: 48px;
`;

export const Eyebrow = styled.p`
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
  color: #2563eb;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 56px;
  line-height: 1.05;
  letter-spacing: -0.04em;
`;

export const Subtitle = styled.p`
  margin: 24px 0 0;
  max-width: 560px;
  font-size: 18px;
  line-height: 1.7;
  color: #475569;
`;

export const ActionRow = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 32px;
`;

export const PrimaryButton = styled.button`
  border: none;
  border-radius: 14px;
  padding: 14px 22px;
  background: #2563eb;
  color: white;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
`;

export const SecondaryButton = styled.button`
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 14px 22px;
  background: white;
  color: #0f172a;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  max-width: 900px;
`;

export const StatCard = styled.article`
  padding: 24px;
  border-radius: 20px;
  background: white;
  border: 1px solid #e2e8f0;
`;

export const StatValue = styled.h2`
  margin: 0;
  font-size: 32px;
`;

export const StatLabel = styled.p`
  margin: 8px 0 0;
  color: #64748b;
  font-size: 14px;
`;
