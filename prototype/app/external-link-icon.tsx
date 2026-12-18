export function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      focusable="false"
      width="0.85em"
      height="0.85em"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: "inline-block", flexShrink: 0, verticalAlign: "-0.08em" }}
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
