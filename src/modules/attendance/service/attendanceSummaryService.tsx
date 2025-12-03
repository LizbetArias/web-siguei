import type {
    AttendanceSummaryResponse,
    ApiResponse,
    StatisticsResponse,
    RecalculationRequest
} from '../models/attendanceSummaryModels';

/**
 * URL base de la API
 * Cambiar según el entorno (desarrollo, producción, etc.)
 */
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:9087/api/v1/attendance-summary';

/**
 * Servicio para gestionar resúmenes de asistencia
 * Contiene todos los métodos para interactuar con el backend
 */
export const attendanceSummaryService = {
  /**
   * Obtiene todos los resúmenes de una institución en un período
   * @param institutionId ID de la institución
   * @param year Año académico
   * @param month Mes (1-12)
   * @returns Lista de resúmenes de asistencia
   */
  async getByInstitution(
    institutionId: string,
    year: number,
    month: number
  ): Promise<AttendanceSummaryResponse[]> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/institution/${institutionId}?year=${year}&month=${month}`
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse[]> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al obtener resúmenes de institución:', error);
      throw error;
    }
  },

  /**
   * Obtiene todos los resúmenes de un aula en un período
   * @param classroomId ID del aula
   * @param year Año académico
   * @param month Mes (1-12)
   * @returns Lista de resúmenes del aula
   */
  async getByClassroom(
    classroomId: string,
    year: number,
    month: number
  ): Promise<AttendanceSummaryResponse[]> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/classroom/${classroomId}?year=${year}&month=${month}`
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse[]> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al obtener resúmenes del aula:', error);
      throw error;
    }
  },

  /**
   * Obtiene el resumen de un estudiante específico
   * @param studentId ID del estudiante
   * @param year Año académico
   * @param month Mes (1-12)
   * @returns Resumen de asistencia del estudiante
   */
  async getByStudent(
    studentId: string,
    year: number,
    month: number
  ): Promise<AttendanceSummaryResponse> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/student/${studentId}?year=${year}&month=${month}`
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al obtener resumen del estudiante:', error);
      throw error;
    }
  },

  /**
   * Obtiene el historial anual de un estudiante
   * @param studentId ID del estudiante
   * @param year Año académico
   * @returns Lista de resúmenes de todos los meses del año
   */
  async getStudentYearHistory(
    studentId: string,
    year: number
  ): Promise<AttendanceSummaryResponse[]> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/student/${studentId}/year?year=${year}`
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse[]> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al obtener historial anual:', error);
      throw error;
    }
  },

  /**
   * Obtiene estadísticas consolidadas de una institución
   * @param institutionId ID de la institución
   * @param year Año académico
   * @param month Mes (1-12)
   * @returns Estadísticas del período
   */
  async getStatistics(
    institutionId: string,
    year: number,
    month: number
  ): Promise<StatisticsResponse> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/statistics?institutionId=${institutionId}&year=${year}&month=${month}`
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<StatisticsResponse> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      throw error;
    }
  },

  /**
   * Recalcula el resumen de un estudiante
   * @param request Datos para recalcular
   * @returns Resumen recalculado
   */
  async recalculateSummary(
    request: RecalculationRequest
  ): Promise<AttendanceSummaryResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/recalculate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al recalcular resumen:', error);
      throw error;
    }
  },

  /**
   * Recalcula todos los resúmenes de un aula
   * @param request Datos para recalcular
   * @returns Lista de resúmenes recalculados
   */
  async recalculateClassroom(
    request: RecalculationRequest
  ): Promise<AttendanceSummaryResponse[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/recalculate/classroom`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse[]> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al recalcular aula:', error);
      throw error;
    }
  },

  /**
   * Genera resúmenes de ejemplo para todos los estudiantes
   * @param year Año académico
   * @param month Mes (1-12)
   * @param totalSchoolDays Total de días hábiles del mes
   * @returns Lista de resúmenes generados
   */
  async generateSamples(
    year: number,
    month: number,
    totalSchoolDays: number
  ): Promise<AttendanceSummaryResponse[]> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/generate-samples?year=${year}&month=${month}&totalSchoolDays=${totalSchoolDays}`,
        {
          method: 'POST',
        }
      );

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }

      const data: ApiResponse<AttendanceSummaryResponse[]> = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error al generar datos de ejemplo:', error);
      throw error;
    }
  },

  /**
   * Elimina un resumen por su ID
   * @param id UUID del resumen
   */
  async deleteSummary(id: string): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error al eliminar resumen:', error);
      throw error;
    }
  },

  /**
   * Verifica el estado del servicio
   * @returns Estado del servicio
   */
  async healthCheck(): Promise<{ status: string; message: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);

      if (!response.ok) {
        throw new Error('Servicio no disponible');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en health check:', error);
      throw error;
    }
  },
};

export default attendanceSummaryService;