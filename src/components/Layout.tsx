import React from 'react';
import { Layout as BaseLayout, type NavItem } from '../ui';

const NAV_ITEMS: NavItem[] = [{ href: '/', label: '대출 목록' }];

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <BaseLayout title="대출 서비스" navItems={NAV_ITEMS}>
      {children}
    </BaseLayout>
  );
};

export default Layout;
