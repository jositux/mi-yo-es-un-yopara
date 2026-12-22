import PressPage from '@/components/press/PressPage';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata('press', 'es');

export default function Page() {
  return (
    <>
      <JsonLd page="press" lang="es" />
      <PressPage lang="es" />
    </>
  );
}
