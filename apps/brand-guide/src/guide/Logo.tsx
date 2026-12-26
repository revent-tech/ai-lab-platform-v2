import logoDark from "@kit/Identity/revent-lab-logo-dark.svg";
import logo from "@kit/Identity/revent-lab-logo.svg";

/** The lockup for the current theme. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <img src={logo} alt="Revent Lab" className="w-full dark:hidden" />
      <img src={logoDark} alt="Revent Lab" className="hidden w-full dark:block" />
    </span>
  );
}
