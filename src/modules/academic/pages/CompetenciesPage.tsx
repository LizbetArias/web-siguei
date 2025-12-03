import { CompetencyList } from "../components/CompetencyList";

export const CompetenciesPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Catálogo de Competencias
      </h1>
      <CompetencyList />
    </div>
  );
};
