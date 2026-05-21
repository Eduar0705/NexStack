// Bloque de código reutilizable.
function Code({ children }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-lg bg-ink-900 px-4 py-3 text-sm text-slate-100">
      <code>{children}</code>
    </pre>
  );
}

function Seccion({ id, titulo, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-slate-200 py-8 first:border-0">
      <h2 className="text-2xl font-bold text-ink-900">{titulo}</h2>
      <div className="mt-3 space-y-3 text-ink-700">{children}</div>
    </section>
  );
}

const indice = [
  ['instalacion', 'Instalación'],
  ['primer-uso', 'Primer uso'],
  ['proyectos', 'Crear un proyecto'],
  ['terminal', 'Terminal de desarrollo'],
  ['base-datos', 'Base de datos'],
];

export default function Documentacion() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-extrabold text-ink-900">Documentación</h1>
      <p className="mt-3 max-w-2xl text-ink-700">
        Guía rápida para poner en marcha tu entorno con NexStack.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_1fr]">
        {/* Índice lateral */}
        <aside className="hidden lg:block">
          <nav className="sticky top-20 space-y-1">
            {indice.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="block rounded px-3 py-1.5 text-sm text-ink-700 hover:bg-nexblue-50 hover:text-nexblue-700">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Contenido */}
        <div>
          <Seccion id="instalacion" titulo="Instalación">
            <p>Descarga el instalador desde la página de <a href="/descargas" className="text-nexblue-600 underline">Descargas</a> y ejecútalo. El asistente te permite elegir la carpeta de instalación y crear un acceso directo en el escritorio. No requiere permisos de administrador.</p>
          </Seccion>

          <Seccion id="primer-uso" titulo="Primer uso">
            <p>Abre NexStack y pulsa <strong>“Iniciar todo”</strong>. Los indicadores de Apache y MySQL se pondrán en verde. La primera vez, la base de datos de MySQL se inicializa automáticamente.</p>
            <p>Comprueba que funciona abriendo <strong>http://localhost/</strong> con el botón <strong>Web</strong>.</p>
          </Seccion>

          <Seccion id="proyectos" titulo="Crear un proyecto">
            <p>Pulsa el botón <strong>📁 Carpeta www</strong> para abrir la carpeta de proyectos. Crea ahí una carpeta, por ejemplo <code className="rounded bg-slate-100 px-1">mi-app</code>:</p>
            <Code>{`www/
└── mi-app/
    └── index.php`}</Code>
            <p>NexStack detecta la carpeta y genera automáticamente el dominio <strong>mi-app.test</strong>. Ábrelo desde la lista de proyectos.</p>
          </Seccion>

          <Seccion id="terminal" titulo="Terminal de desarrollo">
            <p>El botón <strong>⌨ Terminal</strong> (global o por proyecto) abre una consola con PHP, Composer, Node.js y Python ya en el PATH. Algunos ejemplos:</p>
            <Code>{`# Laravel
composer create-project laravel/laravel mi-app
php artisan migrate
php artisan serve

# Frontend
npm install
npm run dev

# Python
python -m venv .venv
pip install flask`}</Code>
          </Seccion>

          <Seccion id="base-datos" titulo="Base de datos">
            <p>Pulsa <strong>🗄 Base de datos</strong> para abrir phpMyAdmin en <strong>http://localhost/phpmyadmin/</strong>. Ya viene configurado para conectarse al MySQL local:</p>
            <Code>{`Host:        127.0.0.1
Usuario:     root
Contraseña:  (vacía)`}</Code>
            <p>Entra directamente, sin pantalla de login (modo configuración para desarrollo local).</p>
          </Seccion>
        </div>
      </div>
    </div>
  );
}
