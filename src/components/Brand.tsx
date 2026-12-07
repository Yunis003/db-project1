export default function Brand() {
  return (
    <a className="brand" href="#overview" aria-label="Caspian ana səhifə">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="12" />
        <ellipse cx="18" cy="18" rx="6" ry="15" transform="rotate(45 18 18)" />
        <circle className="brand-node" cx="28" cy="10" r="2.5" />
      </svg>
      <span>
        caspian<span className="brand-divider">/</span>
        <small>fasiləsizlik</small>
      </span>
    </a>
  );
}
