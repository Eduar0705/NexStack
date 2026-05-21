// URL del instalador alojado en Google Drive. Se abre la página de Drive en
// una pestaña nueva (lo más fiable para archivos grandes, que muestran aviso
// de análisis antivirus en la descarga directa).
const DOWNLOAD_URL = 'https://drive.google.com/file/d/1kLqx2dgWlf__hh5wFEt3FfTVQwOAuBqG/view?usp=sharing';
const VERSION = '1.0.0';
const TAMANO = '244 MB';

const incluye = [
  'Apache HTTP Server 2.4',
  'MariaDB / MySQL 12.2',
  'PHP 8.5 (Thread Safe)',
  'phpMyAdmin 5.2',
  'Composer 2.x',
  'Node.js LTS + npm',
  'Python 3.13 + pip',
];

const requisitos = [
  'Windows 10 o 11 (64 bits)',
  '~1 GB de espacio libre en disco',
  'Puerto 80 (Apache) y 3306 (MySQL) libres',
  'No requiere permisos de administrador (instalación por usuario)',
];

export default function Descargas() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <header className="text-center">
        <h1 className="text-4xl font-extrabold text-ink-900">Descargar NexStack</h1>
        <p className="mx-auto mt-3 max-w-2xl text-ink-700">
          Un único instalador con todo el stack listo para usar. Gratis.
        </p>
      </header>

      {/* Tarjeta principal de descarga */}
      <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <img src="/icon.png" alt="" className="h-16 w-16" />
          <div>
            <h2 className="text-xl font-bold text-ink-900">NexStack para Windows</h2>
            <p className="text-sm text-ink-500">Versión {VERSION} · {TAMANO} · 64 bits</p>
          </div>
        </div>

        <a
          href={DOWNLOAD_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-nexblue-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-nexblue-700"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Descargar NexStack-Setup-{VERSION}.exe
        </a>
        <p className="mt-3 text-center text-xs text-ink-500">
          Al instalar aceptas la licencia de uso. Software creado por Eduar Suarez.
        </p>
      </div>

      {/* Dos columnas: incluye / requisitos */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-ink-900">Qué incluye</h3>
          <ul className="mt-4 space-y-2">
            {incluye.map((i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
                <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-nexteal-400" />
                {i}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-ink-900">Requisitos</h3>
          <ul className="mt-4 space-y-2">
            {requisitos.map((r) => (
              <li key={r} className="flex items-start gap-2 text-sm text-ink-700">
                <span className="mt-1 inline-block h-2 w-2 flex-none rounded-full bg-nexblue-500" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
