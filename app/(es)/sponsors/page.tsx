import SponsorsPage from '@/components/sponsors/SponsorsPage';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata('sponsors', 'es');

export default function Page() {
  return (
    <>
      <JsonLd page="sponsors" lang="es" />
      <SponsorsPage lang="es" />
    </>
  );
}
