import AdminDesk from "@/components/AdminDesk";

export const metadata = {
  title: "Organizer desk — COMSATS Bulletin",
};

export default function AdminPage() {
  return (
    <div>
      <header className="pb-6 mb-6 border-b hairline">
        <h1 className="font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Organizer desk
        </h1>
        <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)] max-w-[66ch]">
          Authenticated workspace for society leads to audit registrations, export CSV rosters, and
          manage active listings.
        </p>
      </header>

      <AdminDesk />
    </div>
  );
}
