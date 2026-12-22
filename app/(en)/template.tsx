import type { ReactNode } from 'react';

/** Se vuelve a montar en cada cambio de página: la nueva página entra con un fundido. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>;
}
