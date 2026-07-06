import Navbar from '../../components/Navbar/Navbar';
import { Content, LayoutContainer } from './styles';
import type { MainLayoutProps } from './types';

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <LayoutContainer>
      <Navbar />

      <Content>{children}</Content>
    </LayoutContainer>
  );
}