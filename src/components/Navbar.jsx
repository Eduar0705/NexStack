import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

// Enlaces de navegación principales.
const enlaces = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/descargas', label: 'Descargas' },
  { to: '/documentacion', label: 'Documentación' },
  { to: '/acerca', label: 'Acerca' },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  const claseEnlace = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium rounded-md transition-colors ${
      isActive
        ? 'text-nexblue-700 bg-nexblue-50'
        : 'text-ink-700 hover:text-nexblue-700 hover:bg-nexblue-50'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center" onClick={() => setAbierto(false)}>
          <img src="/logo.png" alt="NexStack" className="h-9 w-auto" />
        </Link>

        {/* Enlaces (escritorio) */}
        <div className="hidden items-center gap-1 md:flex">
          {enlaces.map((e) => (
            <NavLink key={e.to} to={e.to} end={e.end} className={claseEnlace}>
              {e.label}
            </NavLink>
          ))}
          <Link
            to="/descargas"
            className="ml-2 rounded-md bg-nexblue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-nexblue-700"
          >
            Descargar
          </Link>
        </div>

        {/* Botón menú (móvil) */}
        <button
          className="rounded-md p-2 text-ink-700 hover:bg-slate-100 md:hidden"
          onClick={() => setAbierto((v) => !v)}
          aria-label="Abrir menú"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable (móvil) */}
      {abierto && (
        <div className="border-t border-slate-200 bg-white px-4 py-2 md:hidden">
          {enlaces.map((e) => (
            <NavLink
              key={e.to}
              to={e.to}
              end={e.end}
              className={claseEnlace}
              onClick={() => setAbierto(false)}
              style={{ display: 'block' }}
            >
              {e.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
