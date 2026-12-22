import HomePage from '@/components/home/HomePage';
import JsonLd from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo/metadata';

export const metadata = pageMetadata('home', 'es');

export default function Page() {
  return (
    <>
      <JsonLd page="home" lang="es" />
      <HomePage lang="es" />
    </>
  );
}
