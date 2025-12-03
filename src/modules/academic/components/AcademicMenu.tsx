import { Card, Button } from "antd";
import { useNavigate } from "react-router-dom";

export const AcademicMenu = () => {
  const navigate = useNavigate();

  const items = [
    { title: "Cursos", path: "/gestion-academica/courses" },
    { title: "Competencias", path: "/gestion-academica/competencies" },
    { title: "Capacidades", path: "/gestion-academica/capacities" },
    { title: "Desempeños", path: "/gestion-academica/performances" },
  ];

  return (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      {items.map((item) => (
        <Card key={item.title} style={{ width: 250 }}>
          <h3>{item.title}</h3>
          <Button type="primary" onClick={() => navigate(item.path)}>
            Ir al CRUD
          </Button>
        </Card>
      ))}
    </div>
  );
};
