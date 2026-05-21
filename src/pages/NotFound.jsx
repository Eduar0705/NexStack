import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-nexblue-600">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink-900">Página no encontrada</h1>
      <p className="mt-2 text-ink-700">La página que buscas no existe o se movió.</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-nexblue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-nexblue-700"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
