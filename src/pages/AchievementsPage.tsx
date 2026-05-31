import { BottomTabs } from "../components/BottomTabs";

type Achievement = {
  title: string;
  text: string;
  unlocked: boolean;
};

type Group = {
  name: string;
  tone: "blue" | "pink" | "mint" | "violet";
  progress: string;
  items: Achievement[];
};

const groups: Group[] = [
  {
    name: "Уборка",
    tone: "blue",
    progress: "2/5",
    items: [
      { title: "Чистюля", text: "Убраться 5 раз подряд", unlocked: true },
      { title: "Генеральная", text: "Сделать генеральную уборку", unlocked: true },
      { title: "Без пыли", text: "Протереть всё за неделю", unlocked: false },
      { title: "Идеальный пол", text: "Помыть полы 10 раз", unlocked: false },
    ],
  },
  {
    name: "Готовка",
    tone: "pink",
    progress: "2/5",
    items: [
      { title: "Шеф-повар", text: "Приготовить 10 ужинов", unlocked: true },
      { title: "Завтрак в постель", text: "Подать завтрак партнеру", unlocked: true },
      { title: "Су-вид мастер", text: "Приготовить сложное блюдо", unlocked: false },
      { title: "Без доставки", text: "7 дней только домашняя еда", unlocked: false },
    ],
  },
  {
    name: "Покупки",
    tone: "mint",
    progress: "2/5",
    items: [
      { title: "Закупщик", text: "Сходить в магазин 7 раз", unlocked: true },
      { title: "Оптовик", text: "Купить всё по списку за раз", unlocked: true },
      { title: "Охотник за скидками", text: "Сэкономить на 3 покупках", unlocked: false },
      { title: "Запасливый", text: "Закупиться впрок 5 раз", unlocked: false },
    ],
  },
  {
    name: "Разное",
    tone: "violet",
    progress: "1/5",
    items: [
      { title: "Мастер на все", text: "Выполнить 10 разных задач", unlocked: true },
      { title: "Рекордсмен", text: "30 задач за месяц", unlocked: false },
      { title: "Ранняя пташка", text: "Выполнить задачу до 8 утра", unlocked: false },
      { title: "Командный игрок", text: "50 задач выполнено вместе", unlocked: false },
    ],
  },
];

export function AchievementsPage() {
  return (
    <main className="page achievements-page">
      <section className="card pool-card">
        <h1>Life Tasks</h1>
        <p className="subtle">7 разблокировано</p>

        <article className="progress-banner">
          <p>Получено достижений</p>
          <strong>7 из 20</strong>
          <div className="progress-track">
            <span style={{ width: "35%" }} />
          </div>
        </article>

        {groups.map((group) => (
          <section key={group.name} className="ach-group">
            <p className="meta-row">
              <span className={`tag ${group.tone}`}>{group.name}</span>
              <span className="assignee">{group.progress}</span>
            </p>
            <div className="ach-grid">
              {group.items.map((item) => (
                <article
                  key={item.title}
                  className={item.unlocked ? `ach-card ${group.tone}` : "ach-card locked"}
                >
                  <div className="ach-icon">□</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>
      <BottomTabs />
    </main>
  );
}
