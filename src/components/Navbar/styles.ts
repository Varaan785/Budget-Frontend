import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';

export const Nav = styled.nav`
  height: 72px;
  padding: 0 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f0eeee;
  border-bottom: 1px solid #e5e7eb;
`;

export const Logo = styled.div`
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 16px;
`;

export const NavLinkItem = styled(NavLink)`
  text-decoration: none;
  color: #64748b;
  font-weight: 600;

  &.active {
    color: #2563eb;
  }
`;