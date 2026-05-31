import type { TelegramUser } from "./types";

type TelegramContext = {
  user: TelegramUser | null;
  userName: string;
  colorScheme: "light" | "dark";
  platform: string;
};

export function useTelegramContext(): TelegramContext {
  const webApp = window.Telegram?.WebApp;
  const user = webApp?.initDataUnsafe?.user ?? null;

  const userName =
    user?.first_name || user?.username || user?.last_name || "друг";

  return {
    user,
    userName,
    colorScheme: webApp?.colorScheme ?? "light",
    platform: webApp?.platform ?? "web",
  };
}
