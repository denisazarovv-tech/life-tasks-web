import { BottomTabs } from "../components/BottomTabs";

const menuItems = ["Уведомления", "О нас", "Настройки"];

export function ProfilePage() {
  return (
    <main className="page profile-page">
      <section className="card pool-card">
        <div className="header-row">
          <div>
            <h1>Life Tasks</h1>
            <p className="subtle">Твой профиль</p>
          </div>
          <button className="notify" type="button" aria-label="Уведомления">
            ✓
          </button>
        </div>

        <section className="profile-card">
          <div className="avatar warm">М</div>
          <div>
            <h2>Маша</h2>
            <p>В паре с Сашей · 8 мес.</p>
          </div>
        </section>

        <section className="profile-card">
          <h3>Твой партнёр</h3>
          <div className="partner-row">
            <div className="partner-main">
              <div className="avatar cool">С</div>
              <h2>Саша</h2>
            </div>
            <p className="tasks-today">
              Задач сегодня
              <strong>3</strong>
            </p>
          </div>
        </section>

        <section className="profile-card">
          <h3>Вклад за месяц</h3>
          <div className="contrib-row">
            <span>Маша</span>
            <strong>58%</strong>
          </div>
          <div className="bar orange">
            <span style={{ width: "58%" }} />
          </div>
          <div className="contrib-row">
            <span>Саша</span>
            <strong>42%</strong>
          </div>
          <div className="bar blue">
            <span style={{ width: "42%" }} />
          </div>
        </section>

        <section className="profile-card">
          <h3>Статистика</h3>
          <div className="stats-pair">
            <article className="mini-stat warm-bg">
              <p>23</p>
              <span>задачи в месяце</span>
            </article>
            <article className="mini-stat cool-bg">
              <p>7</p>
              <span>достижения</span>
            </article>
          </div>
        </section>

        <section className="profile-card menu-list">
          {menuItems.map((item) => (
            <button key={item} className="menu-item" type="button">
              <span>{item}</span>
              <span className="arrow">›</span>
            </button>
          ))}
        </section>
      </section>
      <BottomTabs />
    </main>
  );
}
