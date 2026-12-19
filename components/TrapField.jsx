// Spam trap: hidden from people and screen readers, but bots tend to fill it in.
// The Google script marks any submission that has it filled as possible spam.
export default function TrapField({ value, onChange }) {
  return (
    <div className="vh" aria-hidden="true">
      <label>
        Leave this blank
        <input name="contact_url" value={value} onChange={onChange} tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
