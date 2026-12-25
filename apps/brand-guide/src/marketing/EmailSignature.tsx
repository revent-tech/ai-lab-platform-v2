import logo from "@kit/Identity/revent-lab-logo.svg";

/** Always on white, like the mail it ends. */
export function EmailSignature() {
  return (
    <div>
      <h3 className="mb-4 text-lg">Signature</h3>
      <div
        data-theme="light"
        className="rounded-[22px] border border-border bg-(--surface-base) p-7 text-(--text-primary)"
      >
        <div className="grid gap-1 border-s-[3px] border-(--color-brand-purple) ps-[18px]">
          <img src={logo} alt="Revent Lab" className="mb-2 w-[158px]" />
          <strong className="font-semibold">Name Surname</strong>
          <span className="text-(--text-secondary)">Role, Revent AI Lab</span>
          <a href="https://ailab.revent.store/" className="text-(--brand)">
            ailab.revent.store
          </a>
        </div>
      </div>
      <p className="mt-4 text-muted-foreground">
        Logo, name, role and one link. Signature Generator in the product makes these for a whole
        team.
      </p>
    </div>
  );
}
