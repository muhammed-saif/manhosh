import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="page-shell flex min-h-[80vh] items-center justify-center px-5 pt-24 text-center">
      <div><p className="eyebrow mb-4">SIGNAL LOST · 404</p><h1 className="font-display text-5xl text-white">Nothing here.</h1><p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">This page may have moved, or the song you are looking for has not been added yet.</p><Link to="/" className="btn-primary mt-8"><ArrowLeft size={15} /> Back home</Link></div>
    </main>
  );
}
