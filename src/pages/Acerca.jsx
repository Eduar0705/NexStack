import useSEO from '../hooks/useSEO.js';

export default function Acerca() {
  useSEO({
    title: 'Acerca de NexStack — Servidor de desarrollo local creado por Eduar Suarez',
    description:
      'Conoce NexStack, el gestor de servidores locales todo en uno (Apache, MySQL, PHP, Node.js, Python) creado por Eduar Suarez. Alternativa moderna a XAMPP y Laragon.',
    path: '/acerca',
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-extrabold text-ink-900">Acerca de NexStack</h1>

      <div className="mt-6 space-y-4 text-ink-700">
        <p>
          <strong>NexStack</strong> es un gestor de servidores de desarrollo local
          al estilo de Laragon o XAMPP, pero pensado para que todo funcione desde
          el primer momento: un solo instalador trae Apache, MySQL/MariaDB, PHP,
          phpMyAdmin, Composer, Node.js y Python, ya integrados y listos para usar.
        </p>
        <p>
          Su objetivo es eliminar la fricción de montar un entorno local: nada de
          descargar piezas sueltas ni editar archivos de configuración a mano.
          Instala, inicia los servicios y empieza a programar.
        </p>
      </div>

      {/* Autor */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-8">
        <h2 className="text-xl font-bold text-ink-900">Sobre el autor</h2>
        <p className="mt-3 text-ink-700">
          NexStack ha sido creado y es desarrollado por <strong>Eduar Suarez</strong>.
        </p>
        <a
          href="https://portafolio-9kz.pages.dev/"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-nexblue-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-nexblue-700"
        >
          Visitar portafolio
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7" /><path d="M7 7h10v10" />
          </svg>
        </a>
      </div>

      {/* Tecnologías */}
      <div className="mt-10">
        <h2 className="text-xl font-bold text-ink-900">Construido con</h2>
        <p className="mt-2 text-sm text-ink-700">
          La aplicación de escritorio está hecha con Electron; esta web oficial,
          con React, Vite y Tailwind CSS.
        </p>
      </div>
    </div>
  );
}
