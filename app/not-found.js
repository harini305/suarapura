import Link from 'next/link';
import { LogoStacked } from '@/components/Logo';

export const metadata = { title: 'Page not found · Suarapura Resort & Spa' };

export default function NotFound() {
  return (
    <main className="nf">
      <div className="nf__card">
        <LogoStacked className="nf__logo" />
        <h1>This path leads off the cliff</h1>
        <p>The page you were looking for has moved. Everything about Suarapura now lives on one page.</p>
        <div className="nf__actions">
          <Link href="/" prefetch={false} className="btn btn-primary">Back to Suarapura</Link>
          <Link href="/#rooms" prefetch={false} className="btn btn-ghost">See the rooms</Link>
        </div>
      </div>
    </main>
  );
}
