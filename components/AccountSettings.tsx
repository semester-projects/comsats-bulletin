"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PasswordField from "@/components/PasswordField";
import { changePassword, sendVerificationEmail, signOut, updateUser } from "@/lib/auth-client";
import type { SessionUserDTO } from "@/lib/dal";

export default function AccountSettings({ user }: { user: SessionUserDTO }) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [profileMsg, setProfileMsg] = useState("");
  const [profileErr, setProfileErr] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [pwdErr, setPwdErr] = useState("");
  const [savingPwd, setSavingPwd] = useState(false);

  const [verifyMsg, setVerifyMsg] = useState("");

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg("");
    setProfileErr("");
    try {
      const res = await updateUser({ name: name.trim() });
      if (res.error) {
        setProfileErr(res.error.message || "Could not update profile.");
        return;
      }
      setProfileMsg("Profile updated.");
      router.refresh();
    } catch {
      setProfileErr("Network error while saving profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    setSavingPwd(true);
    setPwdMsg("");
    setPwdErr("");
    try {
      const res = await changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      });
      if (res.error) {
        setPwdErr(res.error.message || "Current password was incorrect.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setPwdMsg("Password changed and other active sessions revoked.");
    } catch {
      setPwdErr("Network error while changing password.");
    } finally {
      setSavingPwd(false);
    }
  }

  async function handleResendVerify() {
    setVerifyMsg("");
    await sendVerificationEmail({ email: user.email, callbackURL: "/account" });
    setVerifyMsg("Verification email requested.");
  }

  async function handleSignOut() {
    await signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="space-y-10 max-w-[720px]">
      {!user.emailVerified && (
        <div
          role="status"
          className="p-4 rounded-[6px] border border-[var(--color-rule)] bg-[var(--color-surface)] flex flex-wrap items-center justify-between gap-3"
        >
          <div className="text-[13px] text-[var(--color-ink-secondary)]">
            <strong className="text-[var(--color-ink)]">Email not yet verified.</strong>{" "}
            Confirm <span className="font-mono-tab">{user.email}</span> to enable full account recovery.
            {verifyMsg && <span className="ml-2 text-[var(--color-ok)] font-medium">{verifyMsg}</span>}
          </div>
          <button type="button" onClick={handleResendVerify} className="btn-quiet !py-1.5 !px-3 text-[13px]">
            Resend link
          </button>
        </div>
      )}

      <section className="pb-8 border-b hairline">
        <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)]">
          Profile details
        </h2>
        <form onSubmit={handleProfileSave} className="mt-4 space-y-4 max-w-[460px]">
          <div>
            <label htmlFor="acc-email" className="block text-[13px] font-medium">
              Email address
            </label>
            <input
              id="acc-email"
              type="email"
              disabled
              value={user.email}
              className="mt-1.5 field-input opacity-70 font-mono-tab"
            />
          </div>

          <div>
            <label htmlFor="acc-name" className="block text-[13px] font-medium">
              Display name
            </label>
            <input
              id="acc-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 field-input min-h-[44px]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={savingProfile} className="btn-primary">
              {savingProfile ? "Saving..." : "Save profile"}
            </button>
            {profileMsg && <span className="text-[13px] text-[var(--color-ok)] font-medium">{profileMsg}</span>}
            {profileErr && <span className="text-[13px] text-[var(--color-accent)] font-medium">{profileErr}</span>}
          </div>
        </form>
      </section>

      <section className="pb-8 border-b hairline">
        <h2 className="font-display text-[24px] font-medium text-[var(--color-ink)]">
          Change password
        </h2>
        <p className="mt-1 text-[13px] text-[var(--color-ink-secondary)]">
          Updating your password automatically revokes other active browser sessions.
        </p>
        <form onSubmit={handlePasswordSave} className="mt-4 space-y-4 max-w-[460px]">
          <PasswordField
            id="acc-cur-pwd"
            name="currentPassword"
            label="Current password"
            value={currentPassword}
            onChange={setCurrentPassword}
            autoComplete="current-password"
          />
          <PasswordField
            id="acc-new-pwd"
            name="newPassword"
            label="New password"
            value={newPassword}
            onChange={setNewPassword}
            autoComplete="new-password"
            hint="Minimum 8 characters."
          />
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={savingPwd} className="btn-primary">
              {savingPwd ? "Updating..." : "Update password"}
            </button>
            {pwdMsg && <span className="text-[13px] text-[var(--color-ok)] font-medium">{pwdMsg}</span>}
            {pwdErr && <span className="text-[13px] text-[var(--color-accent)] font-medium">{pwdErr}</span>}
          </div>
        </form>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-[20px] font-medium text-[var(--color-ink)]">
            Active session
          </h2>
          <p className="mt-0.5 text-[13px] text-[var(--color-ink-secondary)]">
            Signed in as <span className="font-mono-tab">{user.email}</span> ({user.role}).
          </p>
        </div>
        <button type="button" onClick={handleSignOut} className="btn-quiet">
          Log out
        </button>
      </section>
    </div>
  );
}
