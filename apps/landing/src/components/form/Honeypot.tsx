/**
 * A field people never see: a value in it means a script filled the form, so the app answers
 * success without keeping anything. Its name and label avoid anything an autofill tool would map to
 * a contact field; the value still goes to the app as `fax`.
 */
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
    >
      <label>
        Leave this field empty
        <input
          type="text"
          name="extra_note"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}
