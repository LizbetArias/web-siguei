/**
 * Módulo: Gestión Académica
 * Página principal con accesos a los CRUDs
 */

import { Link } from "react-router-dom";

export function AcademicPage() {
  const modules = [
    { title: "Cursos", path: "/gestion-academica/cursos", color: "bg-blue-500" },
    { title: "Competencias", path: "/gestion-academica/competencias", color: "bg-green-500" },
    { title: "Capacidades", path: "/gestion-academica/capacidades", color: "bg-purple-500" },
    { title: "Desempeños", path: "/gestion-academica/desempenos", color: "bg-orange-500" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Gestión Académica</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600 mb-6">
          Selecciona un módulo para administrar su información.
        </p>

        {/* Grid de accesos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((mod) => (
            <Link
              key={mod.title}
              to={mod.path}
              className={`flex flex-col items-center justify-center p-6 rounded-lg shadow-md text-white font-semibold hover:opacity-90 transition ${mod.color}`}
            >
              <span className="text-xl">{mod.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
