import {
  HomeContainer,
  HeroSection,
  Eyebrow,
  Title,
  Subtitle,
  ActionRow,
  PrimaryButton,
  SecondaryButton,
  StatsGrid,
  StatCard,
  StatValue,
  StatLabel,
} from './styles';

import type { HomeStat } from './types';

const stats: HomeStat[] = [
  {
    label: 'Kontostand',
    value: '2.450 €',
  },
  {
    label: 'Einnahmen',
    value: '3.200 €',
  },
  {
    label: 'Ausgaben',
    value: '750 €',
  },
];

export default function Home() {
  return (
    <HomeContainer>
      <HeroSection>
        <Eyebrow>Budget App</Eyebrow>

        <Title>Behalte deine Finanzen klar im Blick.</Title>

        <Subtitle>
          Verwalte Einnahmen, Ausgaben und Transaktionen übersichtlich an einem
          Ort.
        </Subtitle>

        <ActionRow>
          <PrimaryButton onClick={() => window.location.href = '/dashboard'}>
            Dashboard öffnen
          </PrimaryButton>
          <SecondaryButton>Transaktionen ansehen</SecondaryButton>
        </ActionRow>
      </HeroSection>

      <StatsGrid>
        {stats.map((stat) => (
          <StatCard key={stat.label}>
            <StatValue>{stat.value}</StatValue>
            <StatLabel>{stat.label}</StatLabel>
          </StatCard>
        ))}
      </StatsGrid>
    </HomeContainer>
  );
}