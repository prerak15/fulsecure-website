'use client';

export default function Field({ id, label, optional, error, full, children }) {
  return (
    <div className={`field${full ? ' full' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="opt"> (optional)</span>}
      </label>
      {children}
      {error && <p className="err" id={`${id}-err`}>{error}</p>}
    </div>
  );
}
