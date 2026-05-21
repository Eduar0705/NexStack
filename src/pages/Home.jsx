import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO.js';

const caracteristicas = [
  { titulo: 'Panel de control', desc: 'Inicia, detén y reinicia Apache y MySQL con un clic, con indicadores de estado y logs en tiempo real.' },
  { titulo: 'Virtual hosts automáticos', desc: 'Crea una carpeta en www/ y obtén al instante un dominio nombre.test, sin tocar configuraciones.' },
  { titulo: 'phpMyAdmin integrado', desc: 'Gestiona tus bases de datos MySQL/MariaDB desde el navegador, ya configurado y listo.' },
  { titulo: 'Terminal de desarrollo', desc: 'Consola con PHP, Composer, Node.js y Python en el PATH. Ejecuta php artisan, npm o pip al instante.' },
  { titulo: 'Totalmente portable', desc: 'Toda la configuración y los binarios viven en la carpeta de instalación. Sin rutas absolutas fijas.' },
  { titulo: 'Instalador todo en uno', desc: 'Un único .exe instala el stack completo. Sin descargas extra ni configuración manual.' },
];

const stack = [
  { nombre: 'Apache', ver: '2.4' },
  { nombre: 'MariaDB', ver: '12.2' },
  { nombre: 'PHP', ver: '8.5' },
  { nombre: 'phpMyAdmin', ver: '5.2' },
  { nombre: 'Composer', ver: '2.x' },
  { nombre: 'Node.js', ver: 'LTS' },
  { nombre: 'Python', ver: '3.13' },
];

const pasos = [
  { n: 1, t: 'Instala', d: 'Descarga el instalador y sigue el asistente. Elige carpeta y acceso directo.' },
  { n: 2, t: 'Inicia', d: 'Abre NexStack y pulsa "Iniciar todo". Apache y MySQL arrancan al momento.' },
  { n: 3, t: 'Desarrolla', d: 'Crea tu proyecto en www/, abre nombre.test y empieza a programar.' },
];

export default function Home() {
  useSEO({
    title: 'NexStack — Servidor de desarrollo local (Apache, MySQL, PHP) | Alternativa a XAMPP y Laragon',
    description:
      'NexStack: servidor de desarrollo local todo en uno para Windows. Apache, MySQL/MariaDB, PHP, phpMyAdmin, Node.js, Python y Composer en un solo instalador gratuito.',
    path: '/',
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-nexblue-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center rounded-full bg-nexteal-400/15 px-3 py-1 text-xs font-semibold text-nexteal-500">
              Servidor de desarrollo local
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
              Tu entorno de desarrollo local,{' '}
              <span className="text-nexblue-600">todo en uno</span>.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink-700">
              NexStack reúne Apache, MySQL, PHP, phpMyAdmin, Node.js, Python y Composer
              en un solo instalador. Sin configurar nada: instala, inicia y desarrolla.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/descargas"
                className="rounded-lg bg-nexblue-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-nexblue-700"
              >
                Descargar para Windows
              </Link>
              <Link
                to="/documentacion"
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-ink-700 transition-colors hover:bg-slate-50"
              >
                Ver documentación
              </Link>
            </div>
          </div>

          <div className="flex justify-center">
            <img src="/logo.png" alt="NexStack" className="w-full max-w-md drop-shadow-sm" />
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-ink-900">Todo lo que necesitas</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-ink-500">
          Pensado para que pases de la instalación al código en minutos.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {caracteristicas.map((c) => (
            <div key={c.titulo} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r from-nexsky-400 to-nexteal-400" />
              <h3 className="text-lg font-semibold text-ink-900">{c.titulo}</h3>
              <p className="mt-2 text-sm text-ink-700">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stack incluido */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold text-ink-900">Stack completo incluido</h2>
          <p className="mx-auto mt-2 max-w-2xl text-ink-500">
            Todas las herramientas vienen empaquetadas y listas para usar.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {stack.map((s) => (
              <div key={s.nombre} className="rounded-lg border border-slate-200 bg-white px-5 py-3 shadow-sm">
                <span className="font-semibold text-ink-900">{s.nombre}</span>
                <span className="ml-2 text-sm text-nexblue-600">{s.ver}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-ink-900">En 3 pasos</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pasos.map((p) => (
            <div key={p.n} className="rounded-xl border border-slate-200 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-nexblue-600 font-bold text-white">
                {p.n}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink-900">{p.t}</h3>
              <p className="mt-2 text-sm text-ink-700">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-gradient-to-r from-nexblue-700 to-nexblue-500 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white">Empieza a desarrollar hoy</h2>
          <p className="mx-auto mt-3 max-w-xl text-nexblue-50">
            Descarga NexStack gratis y ten tu servidor local funcionando en minutos.
          </p>
          <Link
            to="/descargas"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-nexblue-700 shadow-sm transition-transform hover:scale-[1.02]"
          >
            Descargar NexStack
          </Link>
        </div>
      </section>
    </>
  );
}
