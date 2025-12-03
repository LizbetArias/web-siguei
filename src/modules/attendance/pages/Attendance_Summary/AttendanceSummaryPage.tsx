// ═══════════════════════════════════════════════════════════════════════════
// 📁 src/modules/attendance/pages/Attendance_Summary/AttendanceSummaryPage.tsx
// ═══════════════════════════════════════════════════════════════════════════

import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, Download, TrendingUp, Users, Calendar, AlertCircle, Plus } from 'lucide-react';
import { AttendanceSummaryTable } from '../../components/AttendanceSummaryTable';
import { attendanceSummaryService } from '../../service/attendanceSummaryService';
import { showSuccessAlert, showErrorAlert, showConfirmDialog, showLoadingAlert, closeAlert } from '../../../../shared/utils/sweetAlert';
import type { 
  AttendanceSummaryResponse, 
  StatisticsResponse 
} from '../../models/attendanceSummaryModels';

/**
 * Constantes de configuración
 */
const INSTITUTIONS = [
  { id: 'INST-001', name: 'I.E. Valle Grande' },
];

const CLASSROOMS = [
  { id: 'AULA-VERDE', name: 'Aula Verde', code: 'VERDE-1A' },
  { id: 'AULA-MORADO', name: 'Aula Morado', code: 'MORADO-2B' },
  { id: 'AULA-AZUL', name: 'Aula Azul', code: 'AZUL-3C' },
];

const MONTHS = [
  { value: 1, label: 'Enero' },
  { value: 2, label: 'Febrero' },
  { value: 3, label: 'Marzo' },
  { value: 4, label: 'Abril' },
  { value: 5, label: 'Mayo' },
  { value: 6, label: 'Junio' },
  { value: 7, label: 'Julio' },
  { value: 8, label: 'Agosto' },
  { value: 9, label: 'Septiembre' },
  { value: 10, label: 'Octubre' },
  { value: 11, label: 'Noviembre' },
  { value: 12, label: 'Diciembre' },
];

const getAvailableYears = (): number[] => {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: 5 }, (_, i) => currentYear - i);
};

/**
 * Componente: Tarjeta de estadística
 */
interface StatCardProps {
  icon: React.ElementType;
  title: string;
  value: string | number;
  subtitle?: string;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, title, value, subtitle, colorClass }) => {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${colorClass} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 mb-1">
            {value}
          </p>
          {subtitle && (
            <p className="text-gray-400 text-xs">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`p-4 rounded-full ${colorClass.replace('border-', 'bg-').replace('500', '100')}`}>
          <Icon className="w-8 h-8 text-gray-700" />
        </div>
      </div>
    </div>
  );
};

/**
 * Página principal de resúmenes de asistencia
 */
const AttendanceSummaryPage: React.FC = () => {
  // Estados
  const [summaries, setSummaries] = useState<AttendanceSummaryResponse[]>([]);
  const [statistics, setStatistics] = useState<StatisticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  // Filtros
  const [filters, setFilters] = useState({
    institutionId: 'INST-001',
    classroomId: 'AULA-VERDE',
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    totalSchoolDays: 20,
  });

  /**
   * Carga los datos de resúmenes y estadísticas
   */
  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Cargar resúmenes y estadísticas en paralelo
      const [summariesData, statsData] = await Promise.all([
        attendanceSummaryService.getByClassroom(
          filters.classroomId,
          filters.year,
          filters.month
        ),
        attendanceSummaryService.getStatistics(
          filters.institutionId,
          filters.year,
          filters.month
        )
      ]);

      setSummaries(summariesData);
      setStatistics(statsData);
      
      // Mostrar mensaje cuando no hay datos
      if (summariesData.length === 0) {
        showSuccessAlert('Sin datos', 'No se encontraron Datos');
      } else {
        // Mostrar éxito solo si hay datos
        showSuccessAlert('Datos cargados', `Se encontraron ${summariesData.length} estudiantes.`);
      }
    } catch (err: any) {
      const errorMessage = err.message || 'Error al cargar los datos';
      setError(errorMessage);
      setSummaries([]);
      setStatistics(null);
      showErrorAlert('Error al cargar datos', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Genera datos de ejemplo
   */
  const handleGenerateSamples = async () => {
    const result = await showConfirmDialog(
      'Generar datos de ejemplo',
      '¿Está seguro de generar datos de ejemplo? Esto creará registros de asistencia para todos los estudiantes.'
    );
    
    if (!result.isConfirmed) return;

    const loadingAlert = showLoadingAlert('Generando datos de ejemplo...');

    try {
      await attendanceSummaryService.generateSamples(
        filters.year,
        filters.month,
        filters.totalSchoolDays
      );
      
      // Cerrar el loading alert
      closeAlert();
      
      // Recargar datos después de generar
      await loadData();
      
      showSuccessAlert('Datos generados', '✅ Datos de ejemplo generados exitosamente');
    } catch (err: any) {
      closeAlert();
      const errorMessage = err.message || 'Error al generar datos de ejemplo';
      setError(errorMessage);
      showErrorAlert('Error al generar datos', errorMessage);
    }
  };

  /**
   * Maneja el cambio de filtros
   */
  const handleFilterChange = (field: string, value: string | number) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  /**
   * Aplica los filtros y carga los datos
   */
  const handleSearch = () => {
    loadData();
  };

  /**
   * Limpia todos los filtros
   */
  const handleClearFilters = () => {
    setFilters({
      institutionId: 'INST-001',
      classroomId: 'AULA-VERDE',
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
      totalSchoolDays: 20,
    });
    setSearchTerm('');
    showSuccessAlert('Filtros limpiados', 'Todos los filtros han sido restablecidos.');
  };

  /**
   * Exporta los datos a CSV
   */
  const handleExport = async () => {
    if (summaries.length === 0) {
      showErrorAlert('No hay datos', 'No hay datos para exportar. Por favor, cargue algunos datos primero.');
      return;
    }

    try {
      // Crear CSV
      const headers = [
        'Estudiante', 'ID Estudiante', 'Aula', 'Código Aula', 'Total Días', 'Presentes', 
        'Ausentes', 'Tardanzas', 'Justificados', '% Asistencia', 'Estado'
      ];
      
      const csvData = summaries.map(s => [
        s.studentName,
        s.studentId,
        s.classroomName,
        s.classroomCode,
        s.totalSchoolDays,
        s.daysPresent,
        s.daysAbsent,
        s.daysLate,
        s.daysJustified,
        s.attendancePercentage.toFixed(2),
        s.attendanceStatus
      ]);

      const csv = [headers, ...csvData]
        .map(row => row.join(','))
        .join('\n');

      // Descargar
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `resumen_asistencia_${filters.classroomId}_${filters.year}_${filters.month}.csv`;
      link.click();
      
      showSuccessAlert('Exportación completada', `Se han exportado ${summaries.length} registros.`);
    } catch (err: any) {
      const errorMessage = err.message || 'Error al exportar los datos';
      showErrorAlert('Error al exportar', errorMessage);
    }
  };

  /**
   * Cargar datos iniciales
   */
  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            📊 Resúmenes de Asistencia
          </h1>
          <p className="text-gray-600">
            Gestión y análisis de asistencia estudiantil - {MONTHS.find(m => m.value === filters.month)?.label} {filters.year}
          </p>
        </div>

        {/* Panel de acciones */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Buscador */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar estudiante..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Botón filtros */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filtros
              </button>

              {/* Botón exportar */}
              <button
                onClick={handleExport}
                disabled={summaries.length === 0 || loading}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                Exportar
              </button>

              {/* Botón generar datos */}
              <button
                onClick={handleGenerateSamples}
                disabled={loading}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                <Plus className="w-4 h-4" />
                Generar Datos
              </button>
            </div>
          </div>

          {/* Panel de filtros desplegable */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {/* Institución */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Institución
                  </label>
                  <select
                    value={filters.institutionId}
                    onChange={(e) => handleFilterChange('institutionId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {INSTITUTIONS.map(institution => (
                      <option key={institution.id} value={institution.id}>
                        {institution.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Aula */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aula
                  </label>
                  <select
                    value={filters.classroomId}
                    onChange={(e) => handleFilterChange('classroomId', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {CLASSROOMS.map(classroom => (
                      <option key={classroom.id} value={classroom.id}>
                        {classroom.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Año */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Año
                  </label>
                  <select
                    value={filters.year}
                    onChange={(e) => handleFilterChange('year', parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {getAvailableYears().map(year => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mes
                  </label>
                  <select
                    value={filters.month}
                    onChange={(e) => handleFilterChange('month', parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {MONTHS.map(month => (
                      <option key={month.value} value={month.value}>
                        {month.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Días hábiles */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Días Hábiles
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={filters.totalSchoolDays}
                    onChange={(e) => handleFilterChange('totalSchoolDays', parseInt(e.target.value) || 20)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Botones de acción de filtros */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                >
                  <Search className="w-4 h-4" />
                  Aplicar Filtros
                </button>
                
                <button
                  onClick={handleClearFilters}
                  className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Limpiar Filtros
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mensaje de error */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-lg shadow flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-red-700 font-medium">Error</p>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Estadísticas */}
        {statistics && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Users}
              title="Total Estudiantes"
              value={statistics.totalStudents}
              subtitle="Registrados"
              colorClass="border-blue-500"
            />
            <StatCard
              icon={TrendingUp}
              title="Promedio General"
              value={`${statistics.averageAttendance.toFixed(2)}%`}
              subtitle="Asistencia"
              colorClass="border-green-500"
            />
            <StatCard
              icon={Calendar}
              title="Excelente"
              value={statistics.excellentCount}
              subtitle="≥ 95% de asistencia"
              colorClass="border-green-500"
            />
            <StatCard
              icon={AlertCircle}
              title="Requieren Atención"
              value={statistics.regularCount + statistics.badCount}
              subtitle="< 85% de asistencia"
              colorClass="border-red-500"
            />
          </div>
        )}

        {/* Tabla de resúmenes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              Resúmenes de Asistencia - {CLASSROOMS.find(c => c.id === filters.classroomId)?.name}
            </h2>
          </div>
          
          <AttendanceSummaryTable 
            summaries={summaries}
            searchTerm={searchTerm}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
};

export default AttendanceSummaryPage;