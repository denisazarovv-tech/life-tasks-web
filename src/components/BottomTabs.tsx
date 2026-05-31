import { NavLink } from "react-router-dom";

export function BottomTabs() {
  return (
    <nav className="bottom-tabs" aria-label="Основная навигация">
      <NavLink to="/tasks" className={({ isActive }) => tabClass(isActive)}>
        Пул
      </NavLink>
      <NavLink to="/achievements" className={({ isActive }) => tabClass(isActive)}>
        Достижения
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => tabClass(isActive)}>
        Профиль
      </NavLink>
    </nav>
  );
}

function tabClass(isActive: boolean) {
  return isActive ? "tab-button active" : "tab-button";
}
