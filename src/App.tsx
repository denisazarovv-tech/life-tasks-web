import { useState } from "react";
import {
  Award,
  Bell,
  Calendar,
  CheckCircle,
  ChevronRight,
  Circle,
  Clock,
  Coffee,
  Droplets,
  Flame,
  Heart,
  Home,
  Leaf,
  Lock,
  Package,
  Plus,
  Settings,
  Shirt,
  ShoppingCart,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  User,
  Wind,
  Zap,
} from "lucide-react";

type Category = {
  id: string;
  label: string;
  icon: string;
  accent: string;
};

type Task = {
  id: number;
  title: string;
  categoryId: string;
  status: "todo" | "inprogress" | "waiting" | "done";
  icon: string;
  owner: string | null;
};

type TaskStatus = Task["status"];

type Achievement = {
  id: number;
  title: string;
  desc: string;
  categoryId: string;
  unlocked: boolean;
  icon: string;
  color: string;
};

const CATEGORIES: Category[] = [
  { id: "cleaning", label: "Уборка", icon: "wind", accent: "bg-sky-100 text-sky-600" },
  { id: "cooking", label: "Готовка", icon: "coffee", accent: "bg-rose-100 text-rose-600" },
  { id: "shopping", label: "Покупки", icon: "cart", accent: "bg-emerald-100 text-emerald-600" },
  { id: "other", label: "Разное", icon: "package", accent: "bg-violet-100 text-violet-600" },
];

const INITIAL_TASKS: Task[] = [
  { id: 1, title: "Помыть посуду", categoryId: "cooking", status: "todo", icon: "droplets", owner: null },
  { id: 2, title: "Пропылесосить гостиную", categoryId: "cleaning", status: "inprogress", icon: "wind", owner: "Саша" },
  { id: 3, title: "Вынести мусор", categoryId: "other", status: "waiting", icon: "trash", owner: "Маша" },
  { id: 4, title: "Купить продукты", categoryId: "shopping", status: "todo", icon: "cart", owner: null },
  { id: 5, title: "Постирать белье", categoryId: "cleaning", status: "todo", icon: "shirt", owner: null },
  { id: 6, title: "Полить цветы", categoryId: "other", status: "todo", icon: "leaf", owner: null },
  { id: 7, title: "Приготовить ужин", categoryId: "cooking", status: "inprogress", icon: "coffee", owner: "Маша" },
  { id: 8, title: "Разобрать посылку", categoryId: "other", status: "waiting", icon: "package", owner: "Саша" },
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: "Чистюля", desc: "Убраться 5 раз подряд", categoryId: "cleaning", unlocked: true, icon: "sparkles", color: "from-sky-400 to-blue-500" },
  { id: 2, title: "Генеральная", desc: "Сделать генеральную уборку", categoryId: "cleaning", unlocked: true, icon: "wind", color: "from-sky-400 to-blue-500" },
  { id: 3, title: "Без пыли", desc: "Протереть все за неделю", categoryId: "cleaning", unlocked: false, icon: "shirt", color: "from-sky-400 to-blue-500" },
  { id: 4, title: "Идеальный пол", desc: "Помыть полы 10 раз", categoryId: "cleaning", unlocked: false, icon: "droplets", color: "from-sky-400 to-blue-500" },
  { id: 5, title: "Порядок везде", desc: "Ни одной задачи по уборке 3 дня", categoryId: "cleaning", unlocked: false, icon: "leaf", color: "from-sky-400 to-blue-500" },
  { id: 6, title: "Шеф-повар", desc: "Приготовить 10 ужинов", categoryId: "cooking", unlocked: true, icon: "flame", color: "from-rose-400 to-pink-500" },
  { id: 7, title: "Завтрак в постель", desc: "Подать завтрак партнеру", categoryId: "cooking", unlocked: true, icon: "coffee", color: "from-rose-400 to-pink-500" },
  { id: 8, title: "Су-вид мастер", desc: "Приготовить сложное блюдо", categoryId: "cooking", unlocked: false, icon: "sparkles", color: "from-rose-400 to-pink-500" },
  { id: 9, title: "Без доставки", desc: "7 дней только домашняя еда", categoryId: "cooking", unlocked: false, icon: "leaf", color: "from-rose-400 to-pink-500" },
  { id: 10, title: "Мастер завтраков", desc: "Приготовить завтрак 14 дней", categoryId: "cooking", unlocked: false, icon: "droplets", color: "from-rose-400 to-pink-500" },
  { id: 11, title: "Закупщик", desc: "Сходить в магазин 7 раз", categoryId: "shopping", unlocked: true, icon: "cart", color: "from-emerald-400 to-teal-500" },
  { id: 12, title: "Оптовик", desc: "Купить все по списку за раз", categoryId: "shopping", unlocked: true, icon: "sparkles", color: "from-emerald-400 to-teal-500" },
  { id: 13, title: "Охотник за скидками", desc: "Сэкономить на 3 покупках", categoryId: "shopping", unlocked: false, icon: "star", color: "from-emerald-400 to-teal-500" },
  { id: 14, title: "Запасливый", desc: "Закупиться впрок 5 раз", categoryId: "shopping", unlocked: false, icon: "package", color: "from-emerald-400 to-teal-500" },
  { id: 15, title: "Без очередей", desc: "Сходить в магазин до 9 утра", categoryId: "shopping", unlocked: false, icon: "leaf", color: "from-emerald-400 to-teal-500" },
  { id: 16, title: "Мастер на все", desc: "Выполнить 10 разных задач", categoryId: "other", unlocked: true, icon: "trophy", color: "from-violet-400 to-purple-500" },
  { id: 17, title: "Рекордсмен", desc: "30 задач за месяц", categoryId: "other", unlocked: false, icon: "star", color: "from-violet-400 to-purple-500" },
  { id: 18, title: "Ранняя пташка", desc: "Выполнить задачу до 8 утра", categoryId: "other", unlocked: false, icon: "sparkles", color: "from-violet-400 to-purple-500" },
  { id: 19, title: "Командный игрок", desc: "50 задач выполнено вместе", categoryId: "other", unlocked: false, icon: "heart", color: "from-violet-400 to-purple-500" },
  { id: 20, title: "Непрерывность", desc: "Активны 30 дней подряд", categoryId: "other", unlocked: false, icon: "flame", color: "from-violet-400 to-purple-500" },
];

const taskIcon = (icon: string, cls = "w-4 h-4") => {
  const map = { droplets: Droplets, wind: Wind, trash: Trash2, cart: ShoppingCart, shirt: Shirt, leaf: Leaf, coffee: Coffee, package: Package };
  const I = map[icon as keyof typeof map] ?? Circle;
  return <I className={cls} />;
};

const achieveIcon = (icon: string, cls = "w-5 h-5 text-white") => {
  const map = { sparkles: Sparkles, flame: Flame, cart: ShoppingCart, star: Star, heart: Heart, trophy: Trophy, wind: Wind, shirt: Shirt, droplets: Droplets, coffee: Coffee, leaf: Leaf, package: Package };
  const I = map[icon as keyof typeof map] ?? Award;
  return <I className={cls} />;
};

const statusConfig: Record<Exclude<TaskStatus, "done">, { label: string; next: TaskStatus }> = {
  todo: { label: "Взять", next: "inprogress" },
  inprogress: { label: "Сделал!", next: "waiting" },
  waiting: { label: "✓ Проверить", next: "done" },
};

function AddTaskModal({ onClose, onAdd }: { onClose: () => void; onAdd: (input: { title: string; categoryId: string }) => void }) {
  const [title, setTitle] = useState("");
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id);

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end" style={{ background: "rgba(0,0,0,0.4)" }}>
      <div className="bg-white rounded-t-3xl p-6 pb-10">
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Новая задача</h2>
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Название</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 outline-none focus:border-orange-400"
              placeholder="Например: помыть окна"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500 mb-2 block">Категория</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = categoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setCategoryId(cat.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all active:scale-95 ${
                      active ? "bg-orange-500 text-white border-orange-500 shadow-sm shadow-orange-200" : "bg-gray-50 text-gray-500 border-gray-200"
                    }`}
                  >
                    {taskIcon(cat.icon, "w-3.5 h-3.5")}
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm text-gray-600 font-medium">Отмена</button>
          <button
            onClick={() => {
              if (title.trim()) {
                onAdd({ title: title.trim(), categoryId });
                onClose();
              }
            }}
            className="flex-1 py-3 rounded-2xl bg-orange-500 text-white text-sm font-semibold"
          >
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}

function TaskCard({ task, onAction }: { task: Task; onAction: (id: number) => void }) {
  const cfg = task.status === "done" ? undefined : statusConfig[task.status];
  if (!cfg) return null;
  const cat = CATEGORIES.find((c) => c.id === task.categoryId);

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-orange-50 text-orange-500">{taskIcon(task.icon)}</div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-800 text-sm leading-tight">{task.title}</p>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              {cat ? (
                <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${cat.accent}`}>
                  {taskIcon(cat.icon, "w-3 h-3")}
                  {cat.label}
                </span>
              ) : null}
              {task.owner ? <span className="text-xs text-gray-400">· {task.owner}</span> : null}
            </div>
          </div>
        </div>
        <button
          onClick={() => onAction(task.id)}
          className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-all active:scale-95 whitespace-nowrap flex-shrink-0 ${
            task.status === "todo"
              ? "bg-orange-500 text-white shadow-sm shadow-orange-200"
              : task.status === "inprogress"
                ? "bg-emerald-500 text-white shadow-sm shadow-emerald-200"
                : "bg-violet-100 text-violet-700"
          }`}
        >
          {cfg.label}
        </button>
      </div>
    </div>
  );
}

function PoolTab({ tasks, setTasks, showAdd, setShowAdd }: { tasks: Task[]; setTasks: React.Dispatch<React.SetStateAction<Task[]>>; showAdd: boolean; setShowAdd: (v: boolean) => void }) {
  const todo = tasks.filter((t) => t.status === "todo");
  const inprogress = tasks.filter((t) => t.status === "inprogress");
  const waiting = tasks.filter((t) => t.status === "waiting");

  const handleAction = (id: number) => {
    setTasks((prev) =>
      prev
        .map((t): Task => {
          if (t.id !== id) return t;
          if (t.status === "todo") return { ...t, status: "inprogress", owner: "Ты" };
          if (t.status === "inprogress") return { ...t, status: "waiting" };
          if (t.status === "waiting") return { ...t, status: "done" };
          return t;
        })
        .filter((t) => t.status !== "done"),
    );
  };

  const handleAdd = ({ title, categoryId }: { title: string; categoryId: string }) => {
    const cat = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[3];
    setTasks((prev) => [...prev, { id: Date.now(), title, categoryId, status: "todo", icon: cat.icon, owner: null }]);
  };

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2 space-y-5">
      {waiting.length > 0 ? (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Clock className="w-3 h-3" /> Ждут проверки ({waiting.length})
          </p>
          <div className="space-y-2">{waiting.map((t) => <TaskCard key={t.id} task={t} onAction={handleAction} />)}</div>
        </div>
      ) : null}
      {inprogress.length > 0 ? (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Zap className="w-3 h-3" /> В процессе ({inprogress.length})
          </p>
          <div className="space-y-2">{inprogress.map((t) => <TaskCard key={t.id} task={t} onAction={handleAction} />)}</div>
        </div>
      ) : null}
      {todo.length > 0 ? (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Circle className="w-3 h-3" /> Доступные ({todo.length})
          </p>
          <div className="space-y-2">{todo.map((t) => <TaskCard key={t.id} task={t} onAction={handleAction} />)}</div>
        </div>
      ) : null}
      {showAdd ? <AddTaskModal onClose={() => setShowAdd(false)} onAdd={handleAdd} /> : null}
    </div>
  );
}

function AchievementsTab({ achievements }: { achievements: Achievement[] }) {
  const unlocked = achievements.filter((a) => a.unlocked).length;
  const total = achievements.length;

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2 space-y-5">
      <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-4 text-white">
        <p className="text-xs font-medium opacity-80 mb-1">Получено достижений</p>
        <p className="text-3xl font-bold">
          {unlocked} <span className="text-lg font-medium opacity-80">из {total}</span>
        </p>
        <div className="mt-2 bg-white/20 rounded-full h-1.5 w-full">
          <div className="bg-white rounded-full h-1.5" style={{ width: `${(unlocked / total) * 100}%` }} />
        </div>
      </div>

      {CATEGORIES.map((cat) => {
        const group = achievements.filter((a) => a.categoryId === cat.id);
        if (!group.length) return null;
        return (
          <div key={cat.id}>
            <div className="flex items-center gap-2 mb-3">
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cat.accent}`}>
                {taskIcon(cat.icon, "w-3.5 h-3.5")}
                {cat.label}
              </span>
              <span className="text-xs text-gray-400">
                {group.filter((a) => a.unlocked).length}/{group.length}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {group.map((a) =>
                a.unlocked ? (
                  <div key={a.id} className={`bg-gradient-to-br ${a.color} rounded-2xl p-4 text-white`}>
                    <div className="w-10 h-10 bg-white/25 rounded-xl flex items-center justify-center mb-3">{achieveIcon(a.icon)}</div>
                    <p className="font-semibold text-sm leading-tight">{a.title}</p>
                    <p className="text-xs opacity-80 mt-0.5 leading-tight">{a.desc}</p>
                  </div>
                ) : (
                  <div key={a.id} className="bg-gray-100 rounded-2xl p-4 opacity-60">
                    <div className="w-10 h-10 bg-gray-200 rounded-xl flex items-center justify-center mb-3">
                      <Lock className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="font-semibold text-sm text-gray-600 leading-tight">{a.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 leading-tight">{a.desc}</p>
                  </div>
                ),
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProfileTab({ achievements }: { achievements: Achievement[] }) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="flex-1 overflow-y-auto px-4 pb-6 pt-2 space-y-4">
      <div className="bg-white rounded-3xl p-5 shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">М</div>
        <div>
          <p className="font-semibold text-gray-800 text-lg">Маша</p>
          <p className="text-sm text-gray-400">В паре с Сашей · 8 мес.</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <p className="font-semibold text-gray-700 text-sm mb-3">Твой партнер</p>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-violet-500 flex items-center justify-center text-white text-xl font-bold">С</div>
          <div className="flex-1">
            <p className="font-medium text-gray-800">Саша</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Задач сегодня</p>
            <p className="text-sm font-semibold text-gray-700">3</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <p className="font-semibold text-gray-700 text-sm mb-3">Вклад за месяц</p>
        <div className="space-y-3">
          {[{ name: "Маша", pct: 58, color: "bg-orange-400" }, { name: "Саша", pct: 42, color: "bg-blue-400" }].map((p) => (
            <div key={p.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600">{p.name}</span>
                <span className="font-medium text-gray-700">{p.pct}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full">
                <div className={`h-2 ${p.color} rounded-full`} style={{ width: `${p.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <p className="font-semibold text-gray-700 text-sm mb-3">Статистика</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-orange-50 rounded-xl p-3 text-center">
            <Calendar className="w-4 h-4 text-orange-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-gray-800">23</p>
            <p className="text-xs text-gray-400">задачи в месяце</p>
          </div>
          <div className="bg-violet-50 rounded-xl p-3 text-center">
            <Trophy className="w-4 h-4 text-violet-500 mx-auto mb-1" />
            <p className="text-xl font-bold text-gray-800">{unlockedCount}</p>
            <p className="text-xs text-gray-400">достижения</p>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {[{ icon: Bell, label: "Уведомления" }, { icon: Heart, label: "О нас" }, { icon: Settings, label: "Настройки" }].map(({ icon: Icon, label }) => (
          <button key={label} className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-gray-50 last:border-0 active:bg-gray-50">
            <Icon className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-700 flex-1 text-left">{label}</span>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function App() {
  const [tab, setTab] = useState("pool");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [achievements] = useState(INITIAL_ACHIEVEMENTS);
  const [showAdd, setShowAdd] = useState(false);

  const tabs = [
    { id: "pool", label: "Пул", icon: Home },
    { id: "achievements", label: "Достижения", icon: Trophy },
    { id: "profile", label: "Профиль", icon: User },
  ];

  const waitingCount = tasks.filter((t) => t.status === "waiting").length;

  return (
    <div className="min-h-screen bg-orange-50 p-2 sm:p-4">
      <div className="max-w-md mx-auto h-[850px] sm:h-[95vh] relative flex flex-col bg-orange-50 overflow-hidden shadow-xl sm:border border-gray-200 rounded-3xl">
        <div className="bg-white/80 backdrop-blur-sm border-b border-orange-100 px-4 pt-10 pb-3 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-gray-800 leading-none">Life Tasks</h1>
              <p className="text-xs text-gray-400 mt-0.5">
                {tab === "pool" ? `${tasks.length} задач в пуле` : tab === "achievements" ? `${achievements.filter((a) => a.unlocked).length} разблокировано` : "Твой профиль"}
              </p>
            </div>
            {waitingCount > 0 ? (
              <div className="relative">
                <div className="w-8 h-8 bg-violet-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-violet-600" />
                </div>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{waitingCount}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          {tab === "pool" ? <PoolTab tasks={tasks} setTasks={setTasks} showAdd={showAdd} setShowAdd={setShowAdd} /> : null}
          {tab === "achievements" ? <AchievementsTab achievements={achievements} /> : null}
          {tab === "profile" ? <ProfileTab achievements={achievements} /> : null}
        </div>

        {tab === "pool" && !showAdd ? (
          <button
            onClick={() => setShowAdd(true)}
            className="absolute bottom-24 right-4 w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200 active:scale-95 transition-transform z-10"
          >
            <Plus className="w-6 h-6 text-white" />
          </button>
        ) : null}

        <div className="bg-white border-t border-orange-100 px-2 pb-6 pt-2 flex-shrink-0">
          <div className="flex">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setTab(id)} className="flex-1 flex flex-col items-center gap-1 py-1 rounded-xl transition-all active:scale-95">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${tab === id ? "bg-orange-100" : ""}`}>
                  <Icon className={`w-4 h-4 ${tab === id ? "text-orange-500" : "text-gray-400"}`} />
                </div>
                <span className={`text-[10px] font-medium ${tab === id ? "text-orange-500" : "text-gray-400"}`}>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
