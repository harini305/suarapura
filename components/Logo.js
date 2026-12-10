// Inline the traced original logo (shape-faithful SVG) so it inherits currentColor.
import fs from 'node:fs';
import path from 'node:path';

const read = (f) =>
  fs
    .readFileSync(path.join(process.cwd(), 'public/brand', f), 'utf8')
    .replace('<svg ', '<svg aria-hidden="true" focusable="false" ');

const MARK = read('logo-mark.svg');
const WORD = read('logo-word.svg');
const STACKED = read('logo-stacked.svg');

export function LogoInline({ className }) {
  return (
    <span className={`logo ${className || ''}`}>
      <span className="logo__mark" dangerouslySetInnerHTML={{ __html: MARK }} />
      <span className="logo__word" dangerouslySetInnerHTML={{ __html: WORD }} />
    </span>
  );
}

export function LogoStacked({ className }) {
  return <span className={`logo-stacked ${className || ''}`} dangerouslySetInnerHTML={{ __html: STACKED }} />;
}
