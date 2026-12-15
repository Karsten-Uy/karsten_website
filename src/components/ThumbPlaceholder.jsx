// Stand-in preview for a project that has no image yet (thumb: null in
// homeShowcase.js). Fills its parent box with a dark gradient and the project's
// initials, so a card can ship before its photo does.
const initials = (title) =>
  title
    .replace(/\(.*?\)/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

const ThumbPlaceholder = ({ title }) => (
  <div
    aria-hidden="true"
    className="grid h-full w-full place-items-center bg-gradient-to-br from-[#0b0f1f] via-[#13203a] to-[#0e3a40]"
  >
    <span className="font-source-code-pro text-lg font-bold tracking-[0.2em] text-[#5ce1e6]/70 sm:text-2xl">
      {initials(title)}
    </span>
  </div>
);

export default ThumbPlaceholder;
