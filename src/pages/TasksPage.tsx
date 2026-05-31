import { useState } from "react";
import { Link } from "react-router-dom";
import { BottomTabs } from "../components/BottomTabs";

const sections = [
  {
    key: "review",
    title: "ЖДУТ ПРОВЕРКИ (2)",
    items: [
      { id: "t1", title: "Вынести мусор", tag: "Разное", assignee: "Маша", action: "Проверить", tone: "violet" },
      { id: "t2", title: "Разобрать посылку", tag: "Разное", assignee: "Саша", action: "Проверить", tone: "violet" },
    ],
  },
  {
    key: "progress",
    title: "В ПРОЦЕССЕ (2)",
    items: [
      { id: "t3", title: "Пропылесосить гостиную", tag: "Уборка", assignee: "Саша", action: "Сделал!", tone: "green" },
      { id: "t4", title: "Приготовить ужин", tag: "Готовка", assignee: "Маша", action: "Сделал!", tone: "green" },
    ],
  },
  {
    key: "available",
    title: "ДОСТУПНЫЕ (4)",
    items: [
      { id: "t5", title: "Помыть посуду", tag: "Готовка", assignee: "", action: "Взять", tone: "orange" },
      { id: "t6", title: "Купить продукты", tag: "Покупки", assignee: "", action: "Взять", tone: "orange" },
      { id: "t7", title: "Постирать белье", tag: "Уборка", assignee: "", action: "Взять", tone: "orange" },
      { id: "t8", title: "Полить цветы", tag: "Разное", assignee: "", action: "Взять", tone: "orange" },
    ],
  },
];

export function TasksPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <main className="page task-pool-page">
      <section className="card pool-card">
        <div className="header-row">
          <div>
            <h1>Life Tasks</h1>
            <p className="subtle">8 задач в пуле</p>
          </div>
          <Link className="notify" to="/welcome" aria-label="Уведомления">
            ✓
          </Link>
        </div>

        {sections.map((section) => (
          <div key={section.key} className="group">
            <h2>{section.title}</h2>
            <div className="task-list">
              {section.items.map((task) => (
                <article key={task.id} className="task-item soft">
                  <div className="task-icon">◻</div>
                  <div className="task-content">
                    <Link to={`/tasks/${task.id}`} className="task-link">
                      <h3>{task.title}</h3>
                    </Link>
                    <p className="meta-row">
                      <span className={`tag ${tagTone(task.tag)}`}>{task.tag}</span>
                      {task.assignee ? <span className="assignee">· {task.assignee}</span> : null}
                    </p>
                  </div>
                  <button type="button" className={`action ${task.tone}`}>
                    {task.action}
                  </button>
                </article>
              ))}
            </div>
          </div>
        ))}

        <button
          className="fab"
          type="button"
          aria-label="Добавить задачу"
          onClick={() => setIsCreateOpen(true)}
        >
          + Добавить задачу
        </button>
      </section>

      {isCreateOpen ? (
        <div className="sheet-overlay" onClick={() => setIsCreateOpen(false)}>
          <section className="create-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="sheet-grabber" />
            <h2>Новая задача</h2>

            <label className="input-label" htmlFor="task-name">
              Название
            </label>
            <input
              className="text-input"
              id="task-name"
              placeholder="Например: помыть окна"
            />

            <p className="input-label">Категория</p>
            <div className="categories">
              <button type="button" className="cat active">
                Уборка
              </button>
              <button type="button" className="cat">
                Готовка
              </button>
              <button type="button" className="cat">
                Покупки
              </button>
              <button type="button" className="cat">
                Разное
              </button>
            </div>

            <div className="sheet-actions">
              <button type="button" className="button secondary" onClick={() => setIsCreateOpen(false)}>
                Отмена
              </button>
              <button type="button" className="button orange" onClick={() => setIsCreateOpen(false)}>
                Добавить
              </button>
            </div>
          </section>
        </div>
      ) : null}

      <BottomTabs />
    </main>
  );
}

function tagTone(tag: string) {
  if (tag === "Уборка") return "blue";
  if (tag === "Готовка") return "pink";
  if (tag === "Покупки") return "mint";
  return "violet";
}
