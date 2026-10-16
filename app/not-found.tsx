import Link from 'next/link';
import { NOT_FOUND } from '@/content/site';

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__content">
        <h1 className="not-found__title">{NOT_FOUND.title}</h1>
        <p className="not-found__message">{NOT_FOUND.text}</p>
        <Link href="/" className="not-found__link">
          {NOT_FOUND.back}
        </Link>
      </div>
    </main>
  );
}
