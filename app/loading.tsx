export default function Loading() {
  return (
    <div className="space-y-8 py-4" aria-busy="true" aria-label="Loading campus bulletin">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] gap-8 pb-8 border-b hairline">
        <div className="space-y-4">
          <div className="h-4 w-56 bg-[var(--color-paper-2)] rounded" />
          <div className="h-11 w-4/5 bg-[var(--color-paper-2)] rounded" />
          <div className="h-5 w-full max-w-[540px] bg-[var(--color-paper-2)] rounded" />
          <div className="h-5 w-3/4 max-w-[440px] bg-[var(--color-paper-2)] rounded" />
        </div>
        <div className="lg:border-l lg:pl-8 hairline space-y-4">
          <div className="h-6 w-40 bg-[var(--color-paper-2)] rounded" />
          <div className="grid grid-cols-3 gap-4 py-4 border-t border-b hairline">
            <div className="h-10 bg-[var(--color-paper-2)] rounded" />
            <div className="h-10 bg-[var(--color-paper-2)] rounded" />
            <div className="h-10 bg-[var(--color-paper-2)] rounded" />
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <div className="h-8 w-52 bg-[var(--color-paper-2)] rounded" />
        <div className="h-24 w-full bg-[var(--color-paper-2)] rounded" />
        <div className="h-24 w-full bg-[var(--color-paper-2)] rounded" />
      </div>
    </div>
  );
}
