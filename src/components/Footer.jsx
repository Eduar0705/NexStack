import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <img src="/icon.png" alt="" className="h-8 w-8" />
          <div>
            <p className="font-semibold text-ink-900">NexStack</p>
            <p className="text-xs text-ink-500">Servidor de desarrollo local</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-700">
          <Link to="/" className="hover:text-nexblue-700">Inicio</Link>
          <Link to="/descargas" className="hover:text-nexblue-700">Descargas</Link>
          <Link to="/documentacion" className="hover:text-nexblue-700">Documentación</Link>
          <Link to="/acerca" className="hover:text-nexblue-700">Acerca</Link>
          <a
            href="https://portafolio-9kz.pages.dev/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-nexblue-700"
          >
            Autor
          </a>
        </nav>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} NexStack — creado por Eduar Suarez.
      </div>
    </footer>
  );
}
