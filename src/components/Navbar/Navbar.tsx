import { Nav, Logo, NavLinks, NavLinkItem } from './styles';
import { BUDGET_ROUTES } from '../../constants/routes';

export default function Navbar() {
  return (
    <Nav>
      <Logo>BudgetApp</Logo>

      <NavLinks>
        <NavLinkItem to={BUDGET_ROUTES.HOME}>Home</NavLinkItem>
        <NavLinkItem to={BUDGET_ROUTES.DASHBOARD}>Dashboard</NavLinkItem>
      </NavLinks>
    </Nav>
  );
}