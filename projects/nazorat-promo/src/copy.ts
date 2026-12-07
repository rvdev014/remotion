import type { Lang } from './timeline';

// ---------- Данные примера (не привязаны к отрасли: штуки, сумы, «Упаковка/Сборка/Маркировка») ----------
// Имена — одна константа, легко заменить. Все итоги ниже считаются из записей, чтобы цифры сходились.
export const NAMES = { ru: ['Азиза', 'Нилуфар', 'Зилола'], uz: ['Aziza', 'Nilufar', 'Zilola'] };

const OPERATIONS = { ru: ['Упаковка', 'Сборка', 'Маркировка'], uz: ['Qadoqlash', 'Yigʻish', 'Markalash'] };
const RATES = [400, 500, 300]; // сум за штуку по видам работ

/** Записи за сегодня: [сотрудник, вид работы, количество]. Первая запись — та, что показываем в мини-аппе. */
const ENTRIES: Array<[number, number, number]> = [
  [0, 0, 120], [0, 1, 160], [0, 0, 160],
  [1, 1, 200], [1, 0, 170],
  [2, 2, 300], [2, 0, 115],
];

const amountOf = ([, op, qty]: [number, number, number]) => qty * RATES[op];

export const data = {
  order: 12,
  firstEntry: { qty: ENTRIES[0][2], amount: amountOf(ENTRIES[0]) },
  firstEmployeeEntries: ENTRIES.filter(([e]) => e === 0).map((e) => ({ op: e[1], qty: e[2], amount: amountOf(e) })),
  firstEmployeeToday: ENTRIES.filter(([e]) => e === 0).reduce((s, e) => s + amountOf(e), 0),
  todayByEmployee: [0, 1, 2].map((i) => ({
    amount: ENTRIES.filter(([e]) => e === i).reduce((s, e) => s + amountOf(e), 0),
    qty: ENTRIES.filter(([e]) => e === i).reduce((s, e) => s + e[2], 0),
  })),
  todayTotal: ENTRIES.reduce((s, e) => s + amountOf(e), 0),
  todayCount: ENTRIES.length,
  monthByEmployee: [4320000, 3960000, 3480000],
  monthTotal: 4320000 + 3960000 + 3480000,
  /** Остаток по заказу #12 до первой записи дня: план минус сделанное на утро (сделано к вечеру минус записи дня по упаковке). */
  get maxBefore() {
    const first = this.orders[0];
    const todayPacked = ENTRIES.filter(([, op]) => op === first.op).reduce((s, e) => s + e[2], 0);
    return first.plan - (first.done - todayPacked);
  },
  orders: [
    { number: 12, op: 0, done: 1440, plan: 2000, closed: false },
    { number: 11, op: 1, done: 2000, plan: 2000, closed: true },
    { number: 14, op: 2, done: 350, plan: 1000, closed: false },
  ],
};

export const formatNumber = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

// ---------- Тексты. Источник — лендинг nazorat-pro.uz и словари приложения; строки «(перевод)» — мои ----------
const texts = {
  ru: {
    unit: 'шт',
    currency: 'сум',
    hook: { eyebrow: 'Владельцам цехов и производств', title: ['Зарплату всё ещё', 'считаете в тетради?'], sub: 'Ошибки и споры стоят вам денег.' },
    before: { kicker: 'Знакомо?', items: ['Калькулятор и бессонные вечера', '«Я сделала больше!» — не проверить', 'Ошибка в подсчёте — из вашего кармана'] },
    title: { brand: 'Nazorat PRO', line: 'считает зарплату за вас', lead: 'Сотрудники отмечают работу в Telegram — зарплата и заказы считаются сами' },
    app: { hello: 'Здравствуйте,', order: 'Заказ', howMany: 'Сколько шт?', max: '(максимум {n})', record: 'Записать', recorded: 'Записано:', doneToday: 'Сделано сегодня', payToday: 'Зарплата за сегодня' },
    captions: { earn: 'Заработок виден сразу', payroll: 'Зарплата автоматически', orders: 'Заказы под контролем', bot: 'Уведомления руководителю' },
    payroll: { title: 'Зарплата', byEmployees: 'По сотрудникам', month: 'Декабрь', toPay: 'К выплате' },
    orders: { title: 'Заказы', closed: 'Завершён' },
    bot: { name: 'Nazorat PRO', role: 'бот', today: 'Сегодня: {amount} сум, {n} записей', inWork: 'Заказы в работе:' },
    points: ['Ничего не нужно устанавливать', 'Вход только по приглашению', 'На трёх языках'],
    outro: { cta: 'Напишите нам в Direct', sub: 'Покажем на примере вашего производства', url: 'nazorat-pro.uz' },
  },
  uz: {
    unit: 'dona',
    currency: 'soʻm',
    hook: { eyebrow: 'Seh va ishlab chiqarish egalariga', title: ['Ish haqini hali ham', 'daftarda hisoblaysizmi?'], sub: 'Xatolar va bahslar sizga pulga tushadi.' }, // (перевод)
    before: { kicker: 'Tanishmi?', items: ['Kalkulyator va uyqusiz kechalar', '«Men koʻproq qildim!» — tekshirib boʻlmaydi', 'Hisobdagi xato — oʻz choʻntagingizdan'] }, // (перевод)
    title: { brand: 'Nazorat PRO', line: 'ish haqini siz uchun hisoblaydi', lead: 'Xodimlar ishini Telegramda belgilaydi — ish haqi va buyurtmalar oʻzi hisoblanadi' }, // (перевод)
    app: { hello: 'Salom,', order: 'Buyurtma', howMany: 'Necha dona?', max: '(koʻpi bilan {n})', record: 'Yozish', recorded: 'Yozildi:', doneToday: 'Bugun bajarilgan', payToday: 'Bugungi ish haqi' },
    captions: { earn: 'Daromad darhol koʻrinadi', payroll: 'Ish haqi avtomatik', orders: 'Buyurtmalar koʻz oldida', bot: 'Rahbarga xabarlar' }, // earn — (перевод)
    payroll: { title: 'Ish haqi', byEmployees: 'Xodimlar boʻyicha', month: 'Dekabr', toPay: 'Toʻlanadigan' },
    orders: { title: 'Buyurtmalar', closed: 'Yakunlangan' },
    bot: { name: 'Nazorat PRO', role: 'bot', today: 'Bugun: {amount} soʻm, {n} ta yozuv', inWork: 'Jarayondagi buyurtmalar:' }, // (перевод; бот сейчас шлёт сводку по-русски)
    points: ['Oʻrnatish shart emas', 'Faqat taklif orqali kirish', 'Uch tilda'],
    outro: { cta: 'Bizga Directga yozing', sub: 'Oʻz ishlab chiqarishingiz misolida koʻrsatamiz', url: 'nazorat-pro.uz' }, // (перевод)
  },
};

export const t = (lang: Lang) => ({ ...texts[lang], names: NAMES[lang], operations: OPERATIONS[lang] });
export type Texts = ReturnType<typeof t>;
