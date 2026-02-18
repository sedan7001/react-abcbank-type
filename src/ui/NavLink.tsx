'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const NavLink: React.FC<NavLinkProps> = ({
  href,
  children,
  icon,
  className = '',
  ...props
}) => {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== '/' && pathname?.startsWith(`${href}/`));

  const baseClasses =
    'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 ease-in-out';
  const activeClasses = 'bg-blue-50 text-blue-700';
  const inactiveClasses = 'text-gray-600 hover:bg-gray-50 hover:text-gray-900';

  return (
    <Link
      href={href}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses} ${className}`}
      {...props}
    >
      {icon && (
        <span
          className={`mr-3 shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'}`}
        >
          {icon}
        </span>
      )}
      {children}
    </Link>
  );
};
