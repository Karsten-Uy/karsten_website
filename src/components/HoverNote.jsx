// Wraps inline content and reveals a small note on hover or keyboard focus
// (e.g. the start-date asterisk). Uses a named group so it doesn't react to a
// parent card's `group-hover`. `placement="top"` opens it upward (footer).
const HoverNote = ({ note, children, className = '', placement = 'bottom' }) => (
  <span
    tabIndex={0}
    className={`group/note relative inline-flex cursor-help items-center gap-2 outline-none ${className}`}
  >
    {children}
    <span
      role="tooltip"
      className={`pointer-events-none absolute z-30 w-[min(80vw,300px)] ${placement === 'top' ? 'bottom-full left-1/2 mb-2 -translate-x-1/2' : 'left-0 top-full mt-2'} rounded-xl border border-[#5ce1e6]/50 bg-[#0b0f1f]/95 px-3.5 py-2.5 text-left font-source-code-pro text-sm normal-case leading-snug tracking-normal text-white/90 opacity-0 shadow-[0_0_18px_rgba(92,225,230,0.3)] transition-opacity duration-150 group-hover/note:opacity-100 group-focus/note:opacity-100`}
    >
      {note}
    </span>
  </span>
);

export default HoverNote;
