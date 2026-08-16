type SkipLinkProps = {
  label: string;
};

export function SkipLink({ label }: SkipLinkProps) {
  return (
    <a
      href="#main"
      className="fixed top-0 left-4 z-[100] -translate-y-[120%] bg-surface px-4 py-3 text-sm text-foreground ring-1 ring-border transition-transform focus:translate-y-4"
    >
      {label}
    </a>
  );
}
