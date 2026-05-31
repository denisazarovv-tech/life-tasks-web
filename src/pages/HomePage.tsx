import { Link } from "react-router-dom";
import { useTelegramContext } from "../telegram/useTelegramContext";

export function HomePage() {
  const { userName, colorScheme, platform } = useTelegramContext();

  return (
    <main className="page">
      <section className="card hero">
        <p className="chip">Life Tasks</p>
        <h1>Привет, {userName}!</h1>
        <p>
          Это базовый каркас веб-клиента для миниаппа Telegram. Дальше заменим
          экран на верстку из Figma.
        </p>
        <Link className="button" to="/tasks">
          Открыть задачи
        </Link>
      </section>

      <section className="card meta">
        <h2>Контекст Telegram</h2>
        <ul>
          <li>Тема: {colorScheme}</li>
          <li>Платформа: {platform}</li>
        </ul>
      </section>
    </main>
  );
}
