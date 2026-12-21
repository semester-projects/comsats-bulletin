import { redirect } from "next/navigation";
import AccountSettings from "@/components/AccountSettings";
import { getCurrentUser } from "@/lib/dal";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Account settings — COMSATS Bulletin",
};

export default async function AccountPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  return (
    <div>
      <header className="pb-6 mb-6 border-b hairline max-w-[720px]">
        <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
          Reader Account
        </p>
        <h1 className="mt-2 font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Account settings
        </h1>
        <p className="mt-2 text-[15px] text-[var(--color-ink-secondary)]">
          Manage your profile, email verification status, password, and active sessions.
        </p>
      </header>

      <AccountSettings user={user} />
    </div>
  );
}
