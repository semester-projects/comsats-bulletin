import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact — COMSATS Bulletin",
};

export default function ContactPage() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] gap-10 py-2 items-start">
      <aside className="lg:pr-8 lg:border-r hairline space-y-4">
        <p className="font-mono-tab text-[12px] text-[var(--color-accent)] font-medium">
          Correspondence
        </p>
        <h1 className="font-display text-[36px] leading-tight font-medium text-[var(--color-ink)]">
          Contact the editorial desk
        </h1>
        <p className="text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
          Report a venue correction, request organizer access for a registered society, or flag a
          security concern.
        </p>

        <div className="double-rule my-4" />

        <dl className="space-y-3 text-[13px]">
          <div>
            <dt className="text-[var(--color-ink-muted)]">Campus</dt>
            <dd className="mt-0.5 text-[var(--color-ink)]">COMSATS University Islamabad, Park Road</dd>
          </div>
          <div>
            <dt className="text-[var(--color-ink-muted)]">Department office</dt>
            <dd className="mt-0.5 text-[var(--color-ink-secondary)]">
              [Placeholder: Official CS Department room number &amp; extension]
            </dd>
          </div>
          <div>
            <dt className="text-[var(--color-ink-muted)]">Official email</dt>
            <dd className="mt-0.5 font-mono-tab text-[var(--color-ink-secondary)]">
              [Placeholder: bulletin-desk@comsats.edu.pk]
            </dd>
          </div>
        </dl>
      </aside>

      <div className="max-w-[560px] w-full">
        <ContactForm />
      </div>
    </section>
  );
}
