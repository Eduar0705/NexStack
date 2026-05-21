import useSEO from '../hooks/useSEO.js';

// Bloque de código reutilizable.
function Code({ children }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-lg bg-ink-900 px-4 py-3 text-sm text-slate-100">
      <code>{children}</code>
    </pre>
  );
}

// Imagen/captura con marco y pie de foto.
function Figura({ src, alt, caption }) {
  return (
    <figure className="mt-4">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full rounded-xl border border-slate-200 shadow-sm"
      />
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-ink-500">{caption}</figcaption>
      )}
    </figure>
  );
}

function Seccion({ id, titulo, children }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-slate-200 py-10 first:border-0 first:pt-0">
      <h2 className="text-2xl font-bold text-ink-900">{titulo}</h2>
      <div className="mt-3 space-y-3 text-ink-700">{children}</div>
    </section>
  );
}

const indice = [
  ['requisitos', 'Requisitos'],
  ['instalacion', 'Instalación paso a paso'],
  ['primer-uso', 'Primer uso'],
  ['proyectos', 'Crear un proyecto'],
  ['terminal', 'Terminal de desarrollo'],
  ['base-datos', 'Base de datos'],
  ['faq', 'Preguntas frecuentes'],
];

export default function Documentacion() {
  useSEO({
    title: 'Documentación de NexStack — Cómo instalar y usar tu servidor local',
    description:
      'Guía completa de NexStack: instalación paso a paso en Windows, primer uso del panel, virtual hosts, terminal con PHP/Node/Python y phpMyAdmin.',
    path: '/documentacion',
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <header>
        <h1 className="text-4xl font-extrabold text-ink-900">Documentación</h1>
        <p className="mt-3 max-w-2xl text-ink-700">
          Aprende a instalar y usar <strong>NexStack</strong>, tu servidor de desarrollo local
          con Apache, MySQL, PHP, phpMyAdmin, Node.js y Python. En pocos minutos tendrás tu
          entorno listo para programar.
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[230px_1fr]">
        {/* Índice lateral */}
        <aside className="hidden lg:block">
          <nav className="sticky top-20 space-y-1">
            <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Contenido</p>
            {indice.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="block rounded px-3 py-1.5 text-sm text-ink-700 hover:bg-nexblue-50 hover:text-nexblue-700">
                {label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Contenido */}
        <div>
          <Seccion id="requisitos" titulo="Requisitos">
            <ul className="ml-5 list-disc space-y-1">
              <li>Windows 10 o 11 (64 bits).</li>
              <li>Alrededor de 1 GB de espacio libre en disco.</li>
              <li>Puertos 80 (Apache) y 3306 (MySQL) disponibles.</li>
              <li>No necesitas permisos de administrador (instalación por usuario).</li>
            </ul>
          </Seccion>

          <Seccion id="instalacion" titulo="Instalación paso a paso">
            <p>
              Descarga el instalador desde la página de{' '}
              <a href="/descargas" className="text-nexblue-600 underline">Descargas</a> y ejecútalo.
              El asistente te guía en cuatro pasos:
            </p>

            <h3 className="mt-6 font-semibold text-ink-900">1. Acepta la licencia</h3>
            <p>Revisa y acepta el contrato de licencia de uso para continuar.</p>
            <Figura
              src="/captura-instalacion-licencia.png"
              alt="Instalador de NexStack mostrando el acuerdo de licencia"
              caption="Paso 1 — Acuerdo de licencia"
            />

            <h3 className="mt-8 font-semibold text-ink-900">2. Elige para quién instalar</h3>
            <p>Recomendado: <strong>“Solo para mí”</strong>, así no requiere permisos de administrador y NexStack puede escribir su configuración sin problemas.</p>
            <Figura
              src="/captura-instalacion-usuario.png"
              alt="Instalador de NexStack: elegir instalar solo para el usuario actual"
              caption="Paso 2 — Tipo de instalación"
            />

            <h3 className="mt-8 font-semibold text-ink-900">3. Selecciona la carpeta</h3>
            <p>Deja la carpeta sugerida o elige otra con “Examinar”. Verás el espacio requerido.</p>
            <Figura
              src="/captura-instalacion-carpeta.png"
              alt="Instalador de NexStack: elegir carpeta de instalación"
              caption="Paso 3 — Carpeta de instalación"
            />

            <h3 className="mt-8 font-semibold text-ink-900">4. Acceso directo</h3>
            <p>Marca la casilla si quieres un acceso directo en el escritorio y pulsa <strong>Instalar</strong>.</p>
            <Figura
              src="/captura-instalacion-acceso-directo.png"
              alt="Instalador de NexStack: crear acceso directo en el escritorio"
              caption="Paso 4 — Acceso directo en el escritorio"
            />
          </Seccion>

          <Seccion id="primer-uso" titulo="Primer uso">
            <p>
              Al abrir NexStack verás el panel de control. Los servicios empiezan
              <strong> detenidos</strong> (indicador rojo).
            </p>
            <Figura
              src="/captura-panel-principal.png"
              alt="Panel de control de NexStack con Apache y MySQL detenidos"
              caption="Panel principal de NexStack"
            />
            <p>
              Pulsa <strong>“Iniciar todo”</strong>: Apache y MySQL/MariaDB arrancan y los
              indicadores se ponen en <strong>verde</strong>. La primera vez, la base de datos
              se inicializa automáticamente. Verás la actividad en el área de logs.
            </p>
            <Figura
              src="/captura-servicios-activos.png"
              alt="NexStack con Apache y MySQL activos y logs de MariaDB en tiempo real"
              caption="Servicios activos — Apache y MariaDB en marcha"
            />
            <p>
              Comprueba que todo funciona con el botón <strong>Web</strong>, que abre
              <strong> http://localhost/</strong>.
            </p>
            <Figura
              src="/captura-bienvenida.png"
              alt="Página de bienvenida de NexStack servida en localhost"
              caption="Página de bienvenida servida por Apache en localhost"
            />
          </Seccion>

          <Seccion id="proyectos" titulo="Crear un proyecto">
            <p>
              Pulsa <strong>📁 Carpeta www</strong> para abrir la carpeta de proyectos y crea
              dentro una carpeta, por ejemplo <code className="rounded bg-slate-100 px-1">mi-app</code>:
            </p>
            <Code>{`www/
└── mi-app/
    └── index.php`}</Code>
            <p>
              NexStack detecta la carpeta y genera automáticamente el dominio
              <strong> mi-app.test</strong>, que aparece en la lista de “Proyectos” listo para abrir.
            </p>
          </Seccion>

          <Seccion id="terminal" titulo="Terminal de desarrollo">
            <p>
              El botón <strong>⌨ Terminal</strong> (global o por proyecto) abre una consola con
              PHP, Composer, Node.js y Python ya en el PATH:
            </p>
            <Code>{`# Laravel
composer create-project laravel/laravel mi-app
php artisan migrate
php artisan serve

# Frontend (Node.js)
npm install
npm run dev

# Python
python -m venv .venv
pip install flask`}</Code>
          </Seccion>

          <Seccion id="base-datos" titulo="Base de datos">
            <p>
              Pulsa <strong>🗄 Base de datos</strong> para abrir phpMyAdmin en
              <strong> http://localhost/phpmyadmin/</strong>. Ya viene configurado:
            </p>
            <Code>{`Host:        127.0.0.1
Usuario:     root
Contraseña:  (vacía)`}</Code>
            <p>Entra directamente, sin pantalla de login (modo configuración para desarrollo local).</p>
          </Seccion>

          <Seccion id="faq" titulo="Preguntas frecuentes">
            <h3 className="font-semibold text-ink-900">¿Apache no arranca?</h3>
            <p>Suele ser porque el puerto 80 está ocupado (IIS, Skype o el servicio “World Wide Web Publishing”). Libéralo y vuelve a iniciar.</p>
            <h3 className="mt-5 font-semibold text-ink-900">¿Es una alternativa a XAMPP o Laragon?</h3>
            <p>Sí. NexStack ofrece un enfoque “todo en uno” similar, pero con PHP, Node.js, Python y Composer ya integrados y una terminal lista para usar.</p>
            <h3 className="mt-5 font-semibold text-ink-900">¿Necesito instalar PHP, Node o Python aparte?</h3>
            <p>No. Todo viene incluido en el instalador. Si ya los tienes en el sistema, la terminal también puede usarlos.</p>
          </Seccion>
        </div>
      </div>
    </div>
  );
}
