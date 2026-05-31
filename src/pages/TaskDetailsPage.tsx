import { Link, useParams } from "react-router-dom";

const mockTask = {
  title: "Разобрать посуду",
  type: "Регулярная",
  deadline: "До воскресенья, 20:00",
  description: "После ужина сложить чистую посуду и протереть столешницу.",
};

export function TaskDetailsPage() {
  const { taskId } = useParams();

  return (
    <main className="page">
      <section className="card">
        <Link className="back-link" to="/tasks">
          {"<- К пулу"}
        </Link>
        <p className="chip">Карточка задачи</p>
        <h1>{mockTask.title}</h1>

        <div className="detail-list">
          <p>
            <strong>Тип:</strong> {mockTask.type}
          </p>
          <p>
            <strong>Срок:</strong> {mockTask.deadline}
          </p>
          <p>
            <strong>Описание:</strong> {mockTask.description}
          </p>
          <p>
            <strong>Статус:</strong> Ожидает подтверждения
          </p>
        </div>

        <button className="button" type="button" disabled>
          Ожидает подтверждения
        </button>
        <p className="helper">ID задачи: {taskId}</p>
      </section>
    </main>
  );
}
