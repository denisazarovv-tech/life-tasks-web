import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type InviteState = "normal" | "invalid" | "expired" | "success";

export function OnboardingPage() {
  const [inviteCode, setInviteCode] = useState("");
  const [inviteState, setInviteState] = useState<InviteState>("normal");

  const message = useMemo(() => {
    if (inviteState === "invalid") {
      return "Инвайт недействителен. Запросите новый.";
    }
    if (inviteState === "expired") {
      return "Срок действия инвайта истек. Нужен новый код.";
    }
    if (inviteState === "success") {
      return "Пара активирована";
    }
    return "Введите код, чтобы сразу подключиться к партнеру.";
  }, [inviteState]);

  return (
    <main className="page onboarding-page">
      <section className="card hero-card">
        <p className="chip">Life Tasks</p>
        <h1>Договоренности без ссор</h1>
        <p>
          Общий пул задач и понятные подтверждения, чтобы бытовые дела не
          превращались в конфликт.
        </p>
        <div className="stack-row">
          <button className="button" type="button">
            Создать пару
          </button>
          <Link className="button secondary" to="#join">
            Присоединиться
          </Link>
        </div>
      </section>

      <section className="card" id="join">
        <h2>Присоединиться по инвайту</h2>
        <label className="input-label" htmlFor="invite-code">
          Код инвайта
        </label>
        <input
          className="text-input"
          id="invite-code"
          value={inviteCode}
          onChange={(event) => setInviteCode(event.target.value)}
          placeholder="Например, LFT-2306"
        />
        <p className={`helper ${inviteState !== "normal" ? "warn" : ""}`}>
          {message}
        </p>
        <div className="stack-row">
          <button className="button" type="button" onClick={() => setInviteState("success")}>
            Подключиться
          </button>
          <button className="button ghost" type="button" onClick={() => setInviteState("invalid")}>
            Invalid
          </button>
          <button className="button ghost" type="button" onClick={() => setInviteState("expired")}>
            Expired
          </button>
        </div>
        <Link className="button secondary full-width" to="/tasks">
          Перейти в общий пул
        </Link>
      </section>
    </main>
  );
}
