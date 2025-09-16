/**
 * Navigation component
 * Handles main navigation links and categories
 */

'use client';

import Link from 'next/link';
import { PRODUCT_CATEGORIES } from '@/constants';

interface NavigationProps {
  className?: string;
}

/**
 * Desktop Navigation Component
 */
export function Navigation({ className }: NavigationProps) {
  return (
    <nav className={className}>
      {PRODUCT_CATEGORIES.slice(0, 3).map((category) => {
        const Icon = category.icon;
        return (
          <Link
            key={category.id}
            href={category.href}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <Icon className="h-4 w-4" />
            {category.name}
          </Link>
        );
      })}
    </nav>
  );
}
