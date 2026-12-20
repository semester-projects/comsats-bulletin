export default function EventDetailLoading() {
  return (
    <div className="max-w-[820px] space-y-5 py-4" aria-busy="true" aria-label="Loading event dispatch">
      <div className="h-4 w-36 bg-[var(--color-paper-2)] rounded" />
      <div className="h-10 w-4/5 bg-[var(--color-paper-2)] rounded" />
      <div className="h-5 w-full bg-[var(--color-paper-2)] rounded" />
      <div className="grid grid-cols-2 gap-4 py-5 border-t border-b hairline">
        <div className="h-12 bg-[var(--color-paper-2)] rounded" />
        <div className="h-12 bg-[var(--color-paper-2)] rounded" />
        <div className="h-12 bg-[var(--color-paper-2)] rounded" />
        <div className="h-12 bg-[var(--color-paper-2)] rounded" />
      </div>
      <div className="h-28 w-full bg-[var(--color-paper-2)] rounded" />
    </div>
  );
}
