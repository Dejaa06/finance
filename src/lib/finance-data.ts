export type Account = {
  id: string;
  name: string;
  shortName: string;
  color: string;
  balance: number;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  color: string;
  budget: number;
  spent: number;
};

export type Transaction = {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  icon: string;
  color: string;
  amount: number;
  type: "expense" | "income";
  account: string;
  date: string;
  day: string;
  recurring?: boolean;
};

export type SavingsGoal = {
  id: string;
  title: string;
  icon: string;
  saved: number;
  target: number;
  tint: string;
  due: string;
};

export type Reminder = {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  due: string;
  icon: "credit" | "home" | "savings";
  accent: string;
};

export const accounts: Account[] = [
  { id: "kaspi", name: "Kaspi Gold", shortName: "Kaspi", color: "#EF4444", balance: 185_400 },
  { id: "cash", name: "Наличные", shortName: "Наличные", color: "#F59E0B", balance: 14_200 },
  { id: "deposit", name: "Депозит", shortName: "Депозит", color: "#7C5CFC", balance: 124_500 },
];

export const categories: Category[] = [
  { id: "groceries", name: "Продукты", icon: "🍞", color: "#F97316", budget: 55_000, spent: 32_800 },
  { id: "credit", name: "Кредиты", icon: "💳", color: "#6366F1", budget: 45_000, spent: 45_000 },
  { id: "clothes", name: "Одежда", icon: "👕", color: "#EC4899", budget: 25_000, spent: 9_450 },
  { id: "transport", name: "Транспорт", icon: "🚗", color: "#22C55E", budget: 22_000, spent: 12_200 },
  { id: "restaurants", name: "Кафе и рестораны", icon: "🍽", color: "#F43F5E", budget: 30_000, spent: 18_650 },
  { id: "entertainment", name: "Развлечения", icon: "🎮", color: "#8B5CF6", budget: 20_000, spent: 7_200 },
  { id: "health", name: "Здоровье", icon: "💊", color: "#14B8A6", budget: 18_000, spent: 3_900 },
  { id: "subscriptions", name: "Подписки", icon: "📱", color: "#0EA5E9", budget: 8_000, spent: 2_990 },
  { id: "gifts", name: "Подарки", icon: "🎁", color: "#E879F9", budget: 10_000, spent: 0 },
  { id: "utilities", name: "Коммунальные", icon: "🏠", color: "#64748B", budget: 20_000, spent: 0 },
  { id: "education", name: "Образование", icon: "📚", color: "#D97706", budget: 15_000, spent: 0 },
  { id: "other", name: "Другое", icon: "💰", color: "#94A3B8", budget: 12_000, spent: 1_800 },
];

export const initialTransactions: Transaction[] = [
  { id: "t1", title: "Magnum", category: "Продукты", categoryId: "groceries", icon: "🍞", color: "#F97316", amount: 12_450, type: "expense", account: "Kaspi Gold", date: "Сегодня, 12:40", day: "Сегодня" },
  { id: "t2", title: "Yandex Go", category: "Транспорт", categoryId: "transport", icon: "🚗", color: "#22C55E", amount: 2_100, type: "expense", account: "Kaspi Gold", date: "Сегодня, 09:15", day: "Сегодня" },
  { id: "t3", title: "Зарплата", category: "Доход", categoryId: "salary", icon: "✦", color: "#7C5CFC", amount: 200_000, type: "income", account: "Kaspi Gold", date: "1 марта, 10:00", day: "1 марта" },
  { id: "t4", title: "Кофейня ZEBRA", category: "Кафе и рестораны", categoryId: "restaurants", icon: "🍽", color: "#F43F5E", amount: 3_450, type: "expense", account: "Kaspi Gold", date: "28 февраля, 17:22", day: "28 февраля" },
  { id: "t5", title: "Netflix", category: "Подписки", categoryId: "subscriptions", icon: "📱", color: "#0EA5E9", amount: 2_990, type: "expense", account: "Kaspi Gold", date: "27 февраля, 08:00", day: "27 февраля", recurring: true },
  { id: "t6", title: "Курс английского", category: "Образование", categoryId: "education", icon: "📚", color: "#D97706", amount: 14_000, type: "expense", account: "Kaspi Gold", date: "26 февраля, 19:41", day: "26 февраля" },
];

export const savingsGoals: SavingsGoal[] = [
  { id: "phone", title: "Новый телефон", icon: "📱", saved: 124_500, target: 480_000, tint: "#7C5CFC", due: "до сентября" },
  { id: "trip", title: "Отпуск", icon: "✈️", saved: 230_000, target: 600_000, tint: "#0EA5E9", due: "до августа" },
  { id: "car", title: "Автомобиль", icon: "🚙", saved: 780_000, target: 3_500_000, tint: "#F59E0B", due: "долгосрочно" },
];

export const reminders: Reminder[] = [
  { id: "r1", title: "Платёж по кредиту", subtitle: "Kaspi Рассрочка", amount: 45_000, due: "через 3 дня", icon: "credit", accent: "#F59E0B" },
  { id: "r2", title: "Отложить в накопления", subtitle: "Сразу после зарплаты", amount: 30_000, due: "в пятницу", icon: "savings", accent: "#7C5CFC" },
];

export const monthSeries = [42, 58, 38, 65, 50, 78, 54, 42, 61, 49, 72, 58, 46, 63];
