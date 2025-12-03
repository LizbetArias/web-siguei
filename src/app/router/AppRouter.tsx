import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { DashboardLayout } from "../../shared/components/layout/DashboardLayout/DashboardLayout"
import { LoginPage } from "../../modules/auth/pages/LoginPage"
import { InstitutionPage } from "../../modules/institution/pages/InstitutionPage"
import { StudentPage } from "../../modules/student/pages/StudentPage"
import { AcademicPage } from "../../modules/academic/pages/AcademicPage"
import CoursesPage from "../../modules/academic/pages/Courses.page"
import { CompetenciesPage } from "../../modules/academic/pages/CompetenciesPage";
import CapacitiesPage from "../../modules/academic/pages/Capacities.page";
import { EventsPage } from "../../modules/events/pages/EventsPage"
import { GradesPage } from "../../modules/grades/pages/GradesPage"
import { AttendancePage } from "../../modules/attendance/pages/AttendancePage"
import { BehaviorPage } from "../../modules/behavior/pages/BehaviorPage"
import { TeacherManagementPage } from "../../modules/TeacherManagement/pages/TeacherManagementPage"
import { PsychologyPage } from "../../modules/psychology/pages/PsychologyPage"
import { PsychologyFormPage } from "../../modules/psychology/pages/PsychologyFormPage"
import { PsychologyViewPage } from "../../modules/psychology/pages/PsychologyViewPage"

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública */}
        <Route path="/login" element={<LoginPage />} />

        {/* Redirección por defecto */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Rutas protegidas dentro del Dashboard */}
        <Route path="/" element={<DashboardLayout />}>
          {/* Módulos principales */}
          <Route path="institucion" element={<InstitutionPage />} />
          <Route path="estudiantes" element={<StudentPage />} />

          {/* Gestión Académica */}
          <Route path="gestion-academica" element={<AcademicPage />} />
          <Route path="gestion-academica/cursos" element={<CoursesPage />} />
          <Route path="gestion-academica/competencias" element={<CompetenciesPage />} />
          <Route path="gestion-academica/capacidades" element={<CapacitiesPage />} />

        

          {/* Otros módulos */}
          <Route path="eventos" element={<EventsPage />} />
          <Route path="notas" element={<GradesPage />} />
          <Route path="asistencias" element={<AttendancePage />} />
          <Route path="comportamiento" element={<BehaviorPage />} />
          <Route path="profesores" element={<TeacherManagementPage />} />
          <Route path="psicologia" element={<PsychologyPage />} />
          <Route path="psicologia/nuevo" element={<PsychologyFormPage />} />
          <Route path="psicologia/editar/:id" element={<PsychologyFormPage />} />
          <Route path="psicologia/ver/:id" element={<PsychologyViewPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
