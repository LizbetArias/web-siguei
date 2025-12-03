// ═══════════════════════════════════════════════════════════════════════════
// 📁 src/modules/attendance/components/AttendanceSummaryTable.tsx
// ═══════════════════════════════════════════════════════════════════════════

import React, { useState } from 'react';
import type { AttendanceSummaryResponse } from '../models/attendanceSummaryModels';

interface AttendanceSummaryTableProps {
  summaries: AttendanceSummaryResponse[];
  searchTerm?: string;
  loading?: boolean;
}

/**
 * Obtiene el color según el estado de asistencia
 */
const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    'Excelente': 'bg-green-100 text-green-800 border-green-500',
    'Bueno': 'bg-blue-100 text-blue-800 border-blue-500',
    'Regular': 'bg-yellow-100 text-yellow-800 border-yellow-500',
    'Malo': 'bg-red-100 text-red-800 border-red-500',
  };
  return colors[status] || 'bg-gray-100 text-gray-800 border-gray-500';
};

/**
 * Componente: Tabla de resúmenes de asistencia
 * Muestra todos los estudiantes con sus estadísticas de asistencia
 */
export const AttendanceSummaryTable: React.FC<AttendanceSummaryTableProps> = ({ 
  summaries, 
  searchTerm = '',
  loading = false
}) => {
  // Estado para la paginación
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Changed from 20 to 10 to ensure pagination is visible with fewer items

  // Filtrar por término de búsqueda
  const filteredSummaries = summaries.filter((summary) =>
    summary.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    summary.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    summary.classroomName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calcular paginación
  const totalPages = Math.ceil(filteredSummaries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedSummaries = filteredSummaries.slice(startIndex, endIndex);

  // Cambiar página
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-16 bg-white rounded-xl shadow-lg">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Cargando datos...</p>
      </div>
    );
  }

  if (filteredSummaries.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl shadow-lg">
        <svg 
          className="mx-auto h-12 w-12 text-gray-400" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
          />
        </svg>
        <p className="mt-4 text-gray-500 text-lg">No hay datos disponibles</p>
        <p className="text-gray-400 text-sm">Intenta cambiar los filtros o generar datos de ejemplo</p>
        {summaries.length > 0 && searchTerm && (
          <p className="text-gray-400 text-sm mt-2">
            Mostrando {summaries.length} resultados totales sin filtro
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-white rounded-xl shadow-lg border border-gray-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gradient-to-r from-blue-600 to-blue-700">
            <tr>
              <th 
                scope="col" 
                className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider"
              >
                Estudiante
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Aula
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Total Días
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Presentes
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Ausentes
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Tardanzas
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Justificados
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                % Asistencia
              </th>
              <th 
                scope="col" 
                className="px-6 py-4 text-center text-xs font-semibold text-white uppercase tracking-wider"
              >
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedSummaries.map((summary, index) => (
              <tr 
                key={summary.id} 
                className={`
                  hover:bg-blue-50 transition-colors duration-150
                  ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                `}
              >
                {/* Estudiante */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold text-sm">
                        {summary.studentName.charAt(0)}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {summary.studentName}
                      </div>
                      <div className="text-xs text-gray-500">
                        ID: {summary.studentId}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Aula */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="text-sm text-gray-900">{summary.classroomName}</div>
                  <div className="text-xs text-gray-500">{summary.classroomCode}</div>
                </td>

                {/* Total Días */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className="text-sm font-semibold text-gray-700">
                    {summary.totalSchoolDays}
                  </span>
                </td>

                {/* Presentes */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">
                    {summary.daysPresent}
                  </span>
                </td>

                {/* Ausentes */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-red-100 text-red-800">
                    {summary.daysAbsent}
                  </span>
                </td>

                {/* Tardanzas */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-orange-100 text-orange-800">
                    {summary.daysLate}
                  </span>
                </td>

                {/* Justificados */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-800">
                    {summary.daysJustified}
                  </span>
                </td>

                {/* Porcentaje */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-lg font-bold text-gray-900">
                      {summary.attendancePercentage.toFixed(2)}%
                    </span>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          summary.attendancePercentage >= 95 ? 'bg-green-500' :
                          summary.attendancePercentage >= 85 ? 'bg-blue-500' :
                          summary.attendancePercentage >= 75 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(summary.attendancePercentage, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </td>

                {/* Estado */}
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span 
                    className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-bold border-2 ${getStatusColor(summary.attendanceStatus)}`}
                  >
                    {summary.attendanceStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {(totalPages > 1 || filteredSummaries.length > 0) && (
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Mostrando <span className="font-semibold">{startIndex + 1}</span> a <span className="font-semibold">{Math.min(endIndex, filteredSummaries.length)}</span> de{' '}
              <span className="font-semibold">{filteredSummaries.length}</span> resultados
            </div>
            {totalPages > 1 && (
              <div className="flex space-x-2">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    currentPage === 1
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Anterior
                </button>
                {[...Array(totalPages)].map((_, i) => {
                  const page = i + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`px-4 py-2 rounded-md text-sm font-medium ${
                        currentPage === page
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}
                <button
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
                    currentPage === totalPages
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Siguiente
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer con información */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Mostrando <span className="font-semibold text-gray-900">{filteredSummaries.length}</span> estudiante(s)
          </span>
          <span>
            Última actualización: {new Date(filteredSummaries[0]?.lastUpdated || new Date()).toLocaleString('es-ES')}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceSummaryTable;