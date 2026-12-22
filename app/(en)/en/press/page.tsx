import PressPage from '@/components/press/PressPage';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata('press', 'en');

export default function Page() {
  return (
    <>
      <JsonLd page="press" lang="en" />
      <PressPage lang="en" />
    </>
  );
}
