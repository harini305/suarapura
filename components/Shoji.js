// Image wrapper whose two rice-paper panels slide apart on reveal (see Motion.js).
export default function Shoji({ children, className = '', style }) {
  return (
    <div className={`shoji ${className}`} style={style}>
      {children}
      <span className="shoji__panel shoji__panel--l" aria-hidden="true" />
      <span className="shoji__panel shoji__panel--r" aria-hidden="true" />
    </div>
  );
}
