/** Se vuelve a montar en cada cambio de página: la nueva página entra con un fundido. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page">{children}</div>;
}
