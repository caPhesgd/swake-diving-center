type InstagramLinkProps = {
  handle: string;
  className?: string;
};

// Instagram glyph (lucide-react no longer ships brand icons).
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export function InstagramLink({ handle, className = "" }: InstagramLinkProps) {
  return (
    <a
      href={`https://www.instagram.com/${handle}/`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`@${handle} on Instagram`}
      className={`inline-flex items-center gap-1.5 rounded text-slate-300 transition hover:text-ocean-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-light ${className}`}
    >
      <InstagramIcon className="h-4 w-4 shrink-0" />
      <span>@{handle}</span>
    </a>
  );
}
