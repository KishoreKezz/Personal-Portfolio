import type { ReactNode } from 'react';

interface DisclosureProps {
  title: string;
  hint?: string;
  compact?: boolean;
  children: ReactNode;
}

// A click-to-open row. The native <details> element keeps the content in the page,
// works with the keyboard and screen readers, and needs no state.
export default function Disclosure({ title, hint, compact = false, children }: DisclosureProps) {
  return (
    <details className={compact ? 'disclosure disclosure-compact' : 'disclosure'}>
      <summary>
        <span className="disclosure-title font-serif">{title}</span>
        {hint && <span className="disclosure-hint font-mono">{hint}</span>}
        <span className="disclosure-icon" aria-hidden="true" />
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}
