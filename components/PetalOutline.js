// Lotus-petal outline (from the logo) drawn at the box's size; offset gold line behind a petal photo.
export function PetalOutline() {
  return (
    <svg className="petal__line" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0.5,0 C0.83,0.17 1,0.45 1,0.7 C1,0.9 0.78,1 0.5,1 C0.22,1 0,0.9 0,0.7 C0,0.45 0.17,0.17 0.5,0 Z" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// Clip path used by .petal__clip (objectBoundingBox so it scales with any box).
export function PetalDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="petal-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.83,0.17 1,0.45 1,0.7 C1,0.9 0.78,1 0.5,1 C0.22,1 0,0.9 0,0.7 C0,0.45 0.17,0.17 0.5,0 Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
