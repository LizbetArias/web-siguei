/**
 * Modelos y tipos para el sistema de resúmenes de asistencia
 */

/**
 * Respuesta del resumen de asistencia de un estudiante
 */
export interface AttendanceSummaryResponse {
  id: string;
  studentId: string;
  studentName: string;
  classroomId: string;
  classroomName: string;
  classroomCode: string;
  institutionId: string;
  institutionName: string;
  academicYear: number;
  month: number;
  monthName: string;
  totalSchoolDays: number;
  daysPresent: number;
  daysAbsent: number;
  daysLate: number;
  daysJustified: number;
  attendancePercentage: number;
  attendanceStatus: 'Excelente' | 'Bueno' | 'Regular' | 'Malo';
  lastUpdated: string;
}

/**
 * Respuesta genérica de la API
 */
export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
  timestamp: string;
  errorCode?: string;
  errorDetails?: string;
}

/**
 * Respuesta de estadísticas consolidadas
 */
export interface StatisticsResponse {
  totalStudents: number;
  excellentCount: number;
  goodCount: number;
  regularCount: number;
  badCount: number;
  averageAttendance: number;
  year: number;
  month: number;
  institutionId: string;
}

/**
 * Parámetros de filtrado
 */
export interface FilterParams {
  studentId?: string;
  classroomId?: string;
  institutionId: string;
  year: number;
  month: number;
}

/**
 * Request para recalcular resúmenes
 */
export interface RecalculationRequest {
  studentId?: string;
  classroomId?: string;
  institutionId: string;
  academicYear: number;
  month: number;
  totalSchoolDays: number;
}

/**
 * Opciones de aula disponibles
 */
export interface ClassroomOption {
  id: string;
  name: string;
  code: string;
}

/**
 * Opciones de estudiante disponibles
 */
export interface StudentOption {
  id: string;
  name: string;
}

/**
 * Estado de carga del componente
 */
export interface LoadingState {
  loading: boolean;
  error: string | null;
}

/**
 * Tipo de estado de asistencia
 */
export type AttendanceStatusType = 'Excelente' | 'Bueno' | 'Regular' | 'Malo';

/**
 * Configuración de colores por estado
 */
export interface StatusConfig {
  color: string;
  bgColor: string;
  icon: string;
}