import type { ReactNode } from 'react';
import RootShell from '@/components/layout/RootShell';
import { baseMetadata, baseViewport } from '@/lib/seo/metadata';

export const metadata = baseMetadata('en');
export const viewport = baseViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
