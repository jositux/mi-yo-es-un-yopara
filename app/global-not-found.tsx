import NotFoundPage from '@/components/layout/NotFoundPage';
import RootShell from '@/components/layout/RootShell';
import { baseMetadata, baseViewport, notFoundMetadata } from '@/lib/seo/metadata';

export const metadata = { ...baseMetadata('es'), ...notFoundMetadata };
export const viewport = baseViewport;

/** 404 de todo el sitio (bilingüe). Es global porque cada idioma tiene su propio layout raíz. */
export default function GlobalNotFound() {
  return (
    <RootShell lang="es">
      <NotFoundPage lang="es" />
    </RootShell>
  );
}
