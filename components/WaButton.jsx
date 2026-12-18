import { SITE, waHref } from '@/lib/site';

export function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.68-1.42 1.32-1.96 1.37-.5.05-.97.23-3.27-.68-2.76-1.09-4.5-3.92-4.64-4.1-.13-.18-1.1-1.47-1.1-2.8 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.55.8 1.9.87 2.04.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.28-.12.56.16.27.72 1.18 1.54 1.92 1.06.94 1.95 1.24 2.23 1.38.27.13.43.11.59-.07.16-.18.68-.8.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.33z" />
    </svg>
  );
}

// With SITE.whatsapp empty these render with no link: they look the same but do nothing when clicked.
const waProps = (message) =>
  SITE.whatsapp
    ? { href: waHref(message), target: '_blank', rel: 'noopener' }
    : { role: 'link', 'aria-disabled': 'true', title: 'WhatsApp coming soon' };

export function WaButton({ message, children, className = 'btn btn-wa' }) {
  return (
    <a className={className} {...waProps(message)}>
      <WaIcon /> {children}
    </a>
  );
}

export function WaText({ message, children }) {
  return <a {...waProps(message)}>{children}</a>;
}

export function WaFloat() {
  return (
    <a className="wa-float" {...waProps('Hi FulSecure, I would like help with insurance.')}>
      <WaIcon />
      <span>WhatsApp us</span>
    </a>
  );
}
